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
    isBOGO : Bool;
  };

  let priceSmall = 450;
  let priceMedium = 800;
  let priceLarge = 1400;

  let bogoLimit = 25;
  var bogoCount = 0;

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

    let isBOGO = bogoCount < bogoLimit;
    let finalQuantity = if (isBOGO) { quantity * 2 } else { quantity };
    let totalPrice = price * quantity;

    let order : Order = {
      orderId = orderCounter;
      customerName;
      customerAddress;
      contactNumber;
      productSize;
      quantity = finalQuantity;
      totalPrice;
      timestamp = Time.now();
      isBOGO;
    };

    orders.add(orderCounter, order);
    orderCounter += 1;

    if (isBOGO) {
      bogoCount += 1;
    };

    order.orderId;
  };

  public query ({ caller }) func getOrder(orderId : Nat) : async ?Order {
    orders.get(orderId);
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func getBOGOStatus() : async {
    remaining : Nat;
    bogoLimit : Nat;
  } {
    {
      remaining = bogoLimit - bogoCount;
      bogoLimit;
    };
  };

  public query ({ caller }) func getProductPrices() : async {
    small : Nat;
    medium : Nat;
    large : Nat;
  } {
    {
      small = priceSmall;
      medium = priceMedium;
      large = priceLarge;
    };
  };
};
