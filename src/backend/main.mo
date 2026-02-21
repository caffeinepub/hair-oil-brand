import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Order "mo:core/Order";

actor {
  // Product type
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
  };

  // Product module for comparison
  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  // Testimonial type
  type Testimonial = {
    id : Nat;
    customerName : Text;
    review : Text;
  };

  // Testimonial module for comparison
  module Testimonial {
    public func compare(t1 : Testimonial, t2 : Testimonial) : Order.Order {
      Nat.compare(t1.id, t2.id);
    };
  };

  // Contact type
  type Contact = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
  };

  // Initialize empty Maps
  let products = Map.empty<Nat, Product>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let contacts = Map.empty<Nat, Contact>();

  // Counters for unique IDs
  var productCounter = 0;
  var testimonialCounter = 0;
  var contactCounter = 0;

  // Add new product
  public shared ({ caller }) func addProduct(name : Text, description : Text, price : Nat, imageUrl : Text) : async () {
    let product = {
      id = productCounter;
      name;
      description;
      price;
      imageUrl;
    };
    products.add(productCounter, product);
    productCounter += 1;
  };

  // Get all products
  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  // Add new testimonial
  public shared ({ caller }) func addTestimonial(customerName : Text, review : Text) : async () {
    let testimonial = {
      id = testimonialCounter;
      customerName;
      review;
    };
    testimonials.add(testimonialCounter, testimonial);
    testimonialCounter += 1;
  };

  // Get all testimonials
  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.values().toArray().sort();
  };

  // Add new contact
  public shared ({ caller }) func addContact(name : Text, email : Text, message : Text) : async () {
    let contact = {
      id = contactCounter;
      name;
      email;
      message;
    };
    contacts.add(contactCounter, contact);
    contactCounter += 1;
  };

  // Get all contacts
  public query ({ caller }) func getContacts() : async [Contact] {
    contacts.values().toArray();
  };
};
