function User(name, email) {
    this.name = name;
    this.email = email;
}

User.prototype.login = function() {
    return `${this.name}' logged in`
}

User.prototype.logout = function() {
    return `${this.name} logged out`
}

User.prototype.getProfile = function() {
    return {
        name: this.name, 
        email: this.email
    }
}

User.prototype.changeEmail = function(newEmail) {
    this.email = newEmail;
}




function Instructor(name, email, skills) {
    // super(name, email)
    User.call(this, name, email)
    this.skills = skills
}

Instructor.prototype = Object.create(User.prototype)
Instructor.prototype.constructor = Instructor


Instructor.prototype.addSkill = function(skill) {
    this.skills.push(skill);
    return `${skill}: skill added`
};

Instructor.prototype.teach = function(courseName) {
    return `${this.name} is teaching ${courseName}`;
};




function Admin(name, email, permissions) {
    User.call(this, name, email)
    this.permissions = permissions
}

Admin.prototype = Object.create(User.prototype)
Admin.prototype.constructor = Admin

Admin.prototype.addPermission = function(permission) {
    this.permissions.push(permission)
}

Admin.prototype.removePermission = function(permission) {
    // this.permissions.push(permission)
    const newPermissions = [];
    for (let i = 0; i < this.permissions.length; i++) {
        if (this.permissions[i] !== permission) {
            newPermissions.push(this.permissions[i]);
        }
    }
    this.permissions = newPermissions;
    return `permission removed`;
}


 const instructor = new Instructor(
  "Mrinal",
  "mrinal@sst.com",
  ["JavaScript", "React"]
);

console.log(instructor.login());

console.log(instructor.teach("Advanced JavaScript"));

// login()
// logout()
// getProfile()

// addPermission(permission)
// removePermission(permission)
