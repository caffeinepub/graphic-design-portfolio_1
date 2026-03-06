import Time "mo:core/Time";
import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  public type Category = {
    #branding;
    #ui_ux;
    #print;
    #illustration;
    #social_media;
  };

  module Category {
    public func compare(category1 : Category, category2 : Category) : Order.Order {
      switch (category1, category2) {
        case (#branding, #branding) { #equal };
        case (#branding, _) { #less };
        case (_, #branding) { #greater };
        case (#ui_ux, #ui_ux) { #equal };
        case (#ui_ux, _) { #less };
        case (_, #ui_ux) { #greater };
        case (#print, #print) { #equal };
        case (#print, _) { #less };
        case (_, #print) { #greater };
        case (#illustration, #illustration) { #equal };
        case (#illustration, _) { #less };
        case (_, #illustration) { #greater };
        case (#social_media, #social_media) { #equal };
      };
    };
  };

  type Project = {
    id : Nat;
    title : Text;
    category : Category;
    description : Text;
    year : Nat;
    tags : [Text];
    featured : Bool;
  };

  module Project {
    public func compareByYear(project1 : Project, project2 : Project) : Order.Order {
      Nat.compare(project1.year, project2.year);
    };

    public func compareByCategory(project1 : Project, project2 : Project) : Order.Order {
      Category.compare(project1.category, project2.category);
    };
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Profile = {
    name : Text;
    tagline : Text;
    bio : Text;
    skills : [Text];
    services : [Text];
  };

  let projects = Map.empty<Nat, Project>();
  var nextProjectId = 1;

  let contactMessages = List.empty<ContactMessage>();

  var profile = {
    name = "Jane Doe";
    tagline = "Creative Graphic Designer";
    bio = "Passionate about crafting visual stories through design...";
    skills = ["Branding", "UI/UX", "Illustration"];
    services = ["Logo Design", "Web Design", "Print Materials"];
  };

  public shared ({ caller }) func createProject(
    title : Text,
    category : Category,
    description : Text,
    year : Nat,
    tags : [Text],
    featured : Bool,
  ) : async Project {
    let id = nextProjectId;
    nextProjectId += 1;
    let project : Project = {
      id;
      title;
      category;
      description;
      year;
      tags;
      featured;
    };
    projects.add(id, project);
    project;
  };

  public shared ({ caller }) func updateProject(
    id : Nat,
    title : Text,
    category : Category,
    description : Text,
    year : Nat,
    tags : [Text],
    featured : Bool,
  ) : async () {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?_) {
        let updatedProject : Project = {
          id;
          title;
          category;
          description;
          year;
          tags;
          featured;
        };
        projects.add(id, updatedProject);
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    if (not projects.containsKey(id)) {
      Runtime.trap("Project not found");
    };
    projects.remove(id);
  };

  public query ({ caller }) func getProject(id : Nat) : async Project {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) { project };
    };
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects.values().toArray();
  };

  public query ({ caller }) func getFeaturedProjects() : async [Project] {
    projects.values().toArray().filter(func(p) { p.featured });
  };

  public query ({ caller }) func getProjectsByYear() : async [Project] {
    projects.values().toArray().sort(Project.compareByYear);
  };

  public query ({ caller }) func getProjectsByCategory() : async [Project] {
    projects.values().toArray().sort(Project.compareByCategory);
  };

  public shared ({ caller }) func addContactMessage(name : Text, email : Text, message : Text) : async () {
    let newMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(newMessage);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.toArray();
  };

  public query ({ caller }) func getProfile() : async Profile {
    profile;
  };

  public shared ({ caller }) func updateProfile(
    name : Text,
    tagline : Text,
    bio : Text,
    skills : [Text],
    services : [Text],
  ) : async () {
    profile := {
      name;
      tagline;
      bio;
      skills;
      services;
    };
  };

  public shared ({ caller }) func prepopulateProjects() : async () {
    if (nextProjectId <= 5) {
      ignore await createProject(
        "Brand Identity for Tech Startup",
        #branding,
        "Developed a complete brand identity...",
        2021,
        ["branding", "logo", "tech"],
        true,
      );

      ignore await createProject(
        "E-commerce App UI/UX",
        #ui_ux,
        "Designed user-friendly interfaces for e-commerce...",
        2022,
        ["ui", "ux", "app"],
        false,
      );

      ignore await createProject(
        "Event Poster Series",
        #print,
        "Created a vibrant poster series...",
        2020,
        ["print", "posters", "events"],
        false,
      );

      ignore await createProject(
        "Social Media Campaign",
        #social_media,
        "Developed visual assets...",
        2021,
        ["social", "branding", "campaign"],
        true,
      );

      ignore await createProject(
        "Children's Book Illustrations",
        #illustration,
        "Illustrated characters and scenes...",
        2019,
        ["illustration", "books", "children"],
        false,
      );
    };
  };
};
