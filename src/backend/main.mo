import Time "mo:core/Time";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";

import MixinStorage "blob-storage/Mixin";



actor {
  public type ProductSize = {
    #small;
    #medium;
    #large;
  };

  public type Order = {
    orderId : Nat;
    customerName : Text;
    customerAddress : Text;
    contactNumber : Text;
    productSize : ProductSize;
    quantity : Nat;
    totalPrice : Nat;
    timestamp : Time.Time;
    isPromotion : Bool;
    totalCostIncludingShipping : Nat;
    shippingCost : Nat;
    discountAmount : Nat;
  };

  let priceSmall = 450;
  let priceMedium = 800;
  let priceLarge = 1400;

  let shippingCost = 100;
  let promotionLimit = 25;
  var promotionCount = 0;

  let orders = Map.empty<Nat, Order>();
  var orderCounter = 0;

  include MixinStorage();

  public shared ({ caller }) func addOrder(
    customerName : Text,
    customerAddress : Text,
    contactNumber : Text,
    productSize : ProductSize,
    quantity : Nat,
  ) : async Nat {
    let price = switch (productSize) {
      case (#small) { priceSmall };
      case (#medium) { priceMedium };
      case (#large) { priceLarge };
    };

    let isPromotion = promotionCount < promotionLimit;
    let promotionQuantity = if (isPromotion) {
      if (quantity >= 2) { quantity + 1 } else { quantity };
    } else { quantity };

    let discountAmount = if (isPromotion and quantity >= 2) {
      price;
    } else { 0 };

    let totalPrice = price * quantity;
    let totalCostIncludingShipping = totalPrice + shippingCost;

    let order : Order = {
      orderId = orderCounter;
      customerName;
      customerAddress;
      contactNumber;
      productSize;
      quantity = promotionQuantity;
      totalPrice;
      timestamp = Time.now();
      isPromotion;
      totalCostIncludingShipping;
      shippingCost;
      discountAmount;
    };

    orders.add(orderCounter, order);
    orderCounter += 1;

    if (isPromotion) {
      promotionCount += 1;
    };

    order.orderId;
  };

  public query ({ caller }) func getOrder(orderId : Nat) : async ?Order {
    orders.get(orderId);
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func getPromotionStatus() : async {
    remaining : Nat;
    promotionLimit : Nat;
  } {
    {
      remaining = promotionLimit - promotionCount;
      promotionLimit;
    };
  };

  public query ({ caller }) func getProductPrices() : async {
    small : Nat;
    medium : Nat;
    large : Nat;
    shipping : Nat;
  } {
    {
      small = priceSmall;
      medium = priceMedium;
      large = priceLarge;
      shipping = shippingCost;
    };
  };
};

