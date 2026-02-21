import Time "mo:core/Time";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import List "mo:core/List";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type ProductSize = {
    #small;
    #medium;
    #large;
  };

  public type OrderedProduct = {
    productSize : ProductSize;
    quantity : Nat;
  };

  public type Order = {
    orderId : Nat;
    customerName : Text;
    customerAddress : Text;
    contactNumber : Text;
    orderedProducts : [OrderedProduct];
    totalPrice : Nat;
    timestamp : Time.Time;
    isPromotion : Bool;
    totalCostIncludingShipping : Nat;
    shippingCost : Nat;
    discountAmount : Nat;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };

  let priceSmall = 450;
  let priceMedium = 800;
  let priceLarge = 1400;
  let shippingCost = 100;
  let promotionLimit = 25;
  var promotionCount = 0;
  var orderCounter = 0;
  let orders = Map.empty<Nat, Order>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  include MixinStorage();

  public shared ({ caller }) func addOrder(
    customerName : Text,
    customerAddress : Text,
    contactNumber : Text,
    orderedProducts : [OrderedProduct],
  ) : async Nat {
    let isPromotion = promotionCount < promotionLimit;
    let updatedProducts = orderedProducts.map(
      func(product) {
        if (isPromotion and product.quantity >= 2) {
          {
            productSize = product.productSize;
            quantity = product.quantity + 1;
          };
        } else {
          product;
        };
      }
    );

    let totalPrice = orderedProducts.foldLeft(
      0,
      func(acc, product) {
        let price = switch (product.productSize) {
          case (#small) { priceSmall };
          case (#medium) { priceMedium };
          case (#large) { priceLarge };
        };
        acc + (price * product.quantity);
      },
    );

    let discountAmount = if (isPromotion) {
      let _ : [OrderedProduct] = orderedProducts.map(
        func(product) {
          if (product.quantity >= 2) {
            return product;
          } else { product };
        }
      );
      priceSmall;
    } else { 0 };

    let order : Order = {
      orderId = orderCounter;
      customerName;
      customerAddress;
      contactNumber;
      orderedProducts = updatedProducts;
      totalPrice;
      timestamp = Time.now();
      isPromotion;
      totalCostIncludingShipping = totalPrice + shippingCost;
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

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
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
