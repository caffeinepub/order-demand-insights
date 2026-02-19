import Map "mo:core/Map";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";


import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";


actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Record type adaptation for orders.
  public type OrderType = {
    #sales;
    #fashion;
  };

  public type Order = {
    id : Nat;
    timestamp : Time.Time;
    amount : Int;
    orderType : OrderType;
    owner : Principal;
  };

  let orders = Map.empty<Nat, Order>();
  var nextOrderId = 0;

  public shared ({ caller }) func addOrder(timestamp : Time.Time, amount : Int, orderType : OrderType) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add orders");
    };

    let order : Order = {
      id = nextOrderId;
      timestamp;
      amount;
      orderType;
      owner = caller;
    };
    orders.add(nextOrderId, order);
    nextOrderId += 1;
    order.id;
  };

  public shared ({ caller }) func deleteOrder(orderId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete orders");
    };

    switch (orders.get(orderId)) {
      case (null) { false };
      case (?order) {
        // Users can only delete their own orders, admins can delete any order
        if (order.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete your own orders");
        };
        orders.remove(orderId);
        true;
      };
    };
  };

  public query ({ caller }) func findByDateRangeAndType(
    from : ?Time.Time,
    to : ?Time.Time,
    orderType : ?OrderType,
  ) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can query orders");
    };

    let filtered = orders.values().toArray().filter(
      func(order) {
        let isWithinFrom = switch (from) {
          case (null) { true };
          case (?from) { order.timestamp >= from };
        };
        let isWithinTo = switch (to) {
          case (null) { true };
          case (?to) { order.timestamp <= to };
        };
        let orderTypeMatch = switch (orderType) {
          case (null) { true };
          case (?requestedType) { order.orderType == requestedType };
        };
        isWithinFrom and isWithinTo and orderTypeMatch;
      }
    );
    filtered;
  };
};
