// #### I ####
type Severity = "Low" | "Medium" | "High" | "Critical";
type BugStatus = "Opened" | "Closed";

interface Bug {
  id: number;
  title: string;
  severity: Severity;
  status: BugStatus;
}

class BugTracker {
  private list: Bug[] = [];
  private nextId: number = 1;
  report(title: string, severity: Severity): Bug {
    const bug: Bug = {
      id: this.nextId,
      title,
      severity,
      status: "Opened",
    };
    this.list.push(bug);
    this.nextId++;
    return bug;
  }
  getCount(): number {
    return this.list.length;
  }
  close(id: number): boolean {
    const findBug = this.list.find((l) => id === l.id);
    if (!findBug) {
      return false;
    }
    findBug.status = "Closed";
    return true;
  }
  getOpen(): Bug[] {
    return this.list.filter((b) => b.status === "Opened");
  }
  getBySeverity(severity: Severity): Bug[] {
    return this.list.filter((b) => b.severity === severity);
  }
  summary(): string {
    const total = this.getCount();
    const countOpen = this.getOpen().length;
    const countClose = total - countOpen;
    return `Total bugs: ${total}, opened bugs: ${countOpen}, closed bugs: ${countClose}`;
  }
}
const tracker = new BugTracker();
const firstBug = tracker.report(
  "Login button unresponsive on Android 14",
  "High"
);
console.log(firstBug.id, firstBug.title, firstBug.severity, firstBug.status);
tracker.report("Typo in footer", "Low");
tracker.report("Payment fails with valid card", "Critical");
tracker.report("Cart badge not updated", "Medium");
// ### II ###
console.log(tracker.getCount());
// ###  III  ###
console.log(tracker.close(2));
console.log(tracker.close(99));

// ### IV ###
console.log(
  "Open bugs:",
  tracker.getOpen().map((t) => t.title)
);

// ### V ###
console.log("Bugs with Critical severity:", tracker.getBySeverity("Critical"));
// console.log("Bugs with Critical severity:", tracker.getBySeverity("urgent"));
// urgent isnt assigned to parameters of severity (can be type of 4 strings);

// ### VI ###
console.log(tracker.summary());

// ### VII ###
const secondTracker = new BugTracker();
secondTracker.report("App crashes on photo upload", "Critical");
console.log(secondTracker.summary());

// ### VIII ###
class LoginPage {
  readonly url = "https://www.saucedemo.com";
  private validUsers: string[] = [
    "standard_user",
    "locked_out_user",
    "problem_user",
    "performance_glitch_user",
  ];
  private password = "secret_sauce";
  login(username: string, password: string) : string {
    if (!username) {
      return "Epic sadface: Username is required";
    }
    if (!password) {
      return "Epic sadface: Password is required";
    }
    if (!this.validUsers.includes(username) || password !== this.password) {
      return "Epic sadface: Username and password do not match any user in this service";
    }
    if (username === "locked_out_user") {
      return "Epic sadface: Sorry, this user has been locked out.";
    }
    return "Products";
  }
}

const loginUser = new LoginPage();

// loginUser.url = "test.com";
// Cannot assign to 'url' because it is a read-only property.

console.log(loginUser.login("", "secret_sauce"));
console.log(loginUser.login("standard_user", ""));
console.log(loginUser.login("username", "password"));
console.log(loginUser.login("standard_user", "password123"));
console.log(loginUser.login("locked_out_user", "secret_sauce"));
console.log(loginUser.login("standard_user", "secret_sauce"));
