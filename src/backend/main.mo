import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";

actor {
  type PhoneStatus = {
    #lost;
    #stolen;
    #found;
    #recovered;
  };

  module PhoneStatus {
    func toNat(status : PhoneStatus) : Nat {
      switch (status) {
        case (#lost) { 0 };
        case (#stolen) { 1 };
        case (#found) { 2 };
        case (#recovered) { 3 };
      };
    };

    public func compare(s1 : PhoneStatus, s2 : PhoneStatus) : Order.Order {
      Nat.compare(toNat(s1), toNat(s2));
    };
  };

  type Report = {
    imei : Text;
    brand : Text;
    contactName : Text;
    contactEmail : Text;
    details : Text;
    dateReported : Time.Time;
    status : PhoneStatus;
  };

  module Report {
    public func compare(r1 : Report, r2 : Report) : Order.Order {
      Text.compare(r1.imei, r2.imei);
    };

    public func compareByStatus(r1 : Report, r2 : Report) : Order.Order {
      PhoneStatus.compare(r1.status, r2.status);
    };

    public func compareByDate(r1 : Report, r2 : Report) : Order.Order {
      Int.compare(r1.dateReported, r2.dateReported);
    };
  };

  let reports = Map.empty<Text, Report>();

  public shared ({ caller }) func reportPhone(imei : Text, brand : Text, contactName : Text, contactEmail : Text, details : Text, status : PhoneStatus) : async () {
    if (reports.containsKey(imei)) { Runtime.trap("Report for this IMEI already exists") };
    let newReport : Report = {
      imei;
      brand;
      contactName;
      contactEmail;
      details;
      dateReported = Time.now();
      status;
    };
    reports.add(imei, newReport);
  };

  public query ({ caller }) func searchByIMEI(imei : Text) : async Report {
    switch (reports.get(imei)) {
      case (null) { Runtime.trap("No report found for this IMEI") };
      case (?report) { report };
    };
  };

  public query ({ caller }) func getAllReports() : async [Report] {
    reports.values().toArray().sort();
  };

  public query ({ caller }) func getAllReportsByStatus() : async [Report] {
    reports.values().toArray().sort(Report.compareByStatus);
  };

  public query ({ caller }) func getAllReportsByDate() : async [Report] {
    reports.values().toArray().sort(Report.compareByDate);
  };

  public shared ({ caller }) func updateReportStatus(imei : Text, newStatus : PhoneStatus) : async () {
    switch (reports.get(imei)) {
      case (null) { Runtime.trap("No report found for this IMEI") };
      case (?report) {
        let updatedReport : Report = {
          imei = report.imei;
          brand = report.brand;
          contactName = report.contactName;
          contactEmail = report.contactEmail;
          details = report.details;
          dateReported = report.dateReported;
          status = newStatus;
        };
        reports.add(imei, updatedReport);
      };
    };
  };

  public shared ({ caller }) func deleteReport(imei : Text) : async () {
    if (not reports.containsKey(imei)) { Runtime.trap("No report found for this IMEI") };
    reports.remove(imei);
  };
};
