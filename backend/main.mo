import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import List "mo:core/List";
import Principal "mo:core/Principal";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    category : Text;
  };

  type Note = {
    id : Nat;
    title : Text;
    subject : Text;
    price : Nat;
    previewUrl : Text;
    isPurchased : Bool;
  };

  type Batch = {
    id : Nat;
    title : Text;
    description : Text;
    price : Nat;
    duration : Nat;
    instructor : Text;
    thumbnail : Text;
    isPurchased : Bool;
  };

  type Purchase = {
    id : Nat;
    userId : Principal;
    itemId : Nat;
    itemType : Text;
    purchasedAt : Time.Time;
    amount : Nat;
  };

  let products = Map.empty<Nat, Product>();
  let notes = Map.empty<Nat, Note>();
  let batches = Map.empty<Nat, Batch>();
  let purchases = Map.empty<Nat, Purchase>();

  var productIdCounter = 0;
  var noteIdCounter = 0;
  var batchIdCounter = 0;
  var purchaseIdCounter = 0;

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.name, p2.name);
    };
  };

  module Batch {
    public func compare(batch1 : Batch, batch2 : Batch) : Order.Order {
      Nat.compare(batch1.price, batch2.price);
    };
  };

  module Note {
    public func compare(note1 : Note, note2 : Note) : Order.Order {
      Text.compare(note1.title, note2.title);
    };
  };

  // Product CRUD
  public shared ({ caller }) func addProduct(
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    category : Text,
  ) : async () {
    let id = productIdCounter;
    let product : Product = {
      id;
      name;
      description;
      price;
      imageUrl;
      category;
    };
    products.add(id, product);
    productIdCounter += 1;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  // Note CRUD
  public shared ({ caller }) func addNote(
    title : Text,
    subject : Text,
    price : Nat,
    previewUrl : Text,
  ) : async () {
    let id = noteIdCounter;
    let note : Note = {
      id;
      title;
      subject;
      price;
      previewUrl;
      isPurchased = false;
    };
    notes.add(id, note);
    noteIdCounter += 1;
  };

  public query ({ caller }) func getNote(id : Nat) : async Note {
    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note not found") };
      case (?note) { note };
    };
  };

  public query ({ caller }) func getAllNotes() : async [Note] {
    notes.values().toArray().sort();
  };

  // Batch CRUD
  public shared ({ caller }) func addBatch(
    title : Text,
    description : Text,
    price : Nat,
    duration : Nat,
    instructor : Text,
    thumbnail : Text,
  ) : async () {
    let id = batchIdCounter;
    let batch : Batch = {
      id;
      title;
      description;
      price;
      duration;
      instructor;
      thumbnail;
      isPurchased = false;
    };
    batches.add(id, batch);
    batchIdCounter += 1;
  };

  public query ({ caller }) func getBatch(id : Nat) : async Batch {
    switch (batches.get(id)) {
      case (null) { Runtime.trap("Batch not found") };
      case (?batch) { batch };
    };
  };

  public query ({ caller }) func getAllBatches() : async [Batch] {
    batches.values().toArray().sort();
  };

  // Purchase Management
  public shared ({ caller }) func purchaseItem(
    userId : Principal,
    itemId : Nat,
    itemType : Text,
    amount : Nat,
  ) : async () {
    let id = purchaseIdCounter;
    let purchase : Purchase = {
      id;
      userId;
      itemId;
      itemType;
      purchasedAt = Time.now();
      amount;
    };
    purchases.add(id, purchase);
    purchaseIdCounter += 1;
  };

  public query ({ caller }) func getPurchasesByUser(userId : Principal) : async [Purchase] {
    let iter = purchases.values();
    let filtered = iter.filter(
      func(p) {
        Principal.equal(p.userId, userId);
      }
    );
    filtered.toArray();
  };

  /// Retrieve Purchased Items by User Id
  public query ({ caller }) func getPurchasedItemsByUser(userId : Principal) : async {
    products : [Product];
    notes : [Note];
    batches : [Batch];
  } {
    let userPurchases = purchases.values().toArray();
    let purchasedProductIds = List.empty<Nat>();
    let purchasedNoteIds = List.empty<Nat>();
    let purchasedBatchIds = List.empty<Nat>();

    for (purchase in userPurchases.values()) {
      switch (purchase.itemType) {
        case ("product") { purchasedProductIds.add(purchase.itemId) };
        case ("note") { purchasedNoteIds.add(purchase.itemId) };
        case ("batch") { purchasedBatchIds.add(purchase.itemId) };
        case (_) {};
      };
    };

    let purchasedProducts = purchasedProductIds.toArray().map(func(id) { products.get(id) }).filter(func(opt) { opt != null }).map(func(opt) { switch (opt) { case (?p) { p }; case (null) { Runtime.trap("Invalid product") } } });
    let purchasedNotes = purchasedNoteIds.toArray().map(func(id) { notes.get(id) }).filter(func(opt) { opt != null }).map(func(opt) { switch (opt) { case (?n) { n }; case (null) { Runtime.trap("Invalid note") } } });
    let purchasedBatches = purchasedBatchIds.toArray().map(func(id) { batches.get(id) }).filter(func(opt) { opt != null }).map(func(opt) { switch (opt) { case (?b) { b }; case (null) { Runtime.trap("Invalid batch") } } });

    {
      products = purchasedProducts;
      notes = purchasedNotes;
      batches = purchasedBatches;
    };
  };
};
