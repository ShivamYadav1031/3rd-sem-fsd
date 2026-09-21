const user={
    username:"suyash",
    loginCount:8,
    signedIn:true,

    getUserDetails:function(){
        // console.log("Got user details from database");

        // console.log(`Username:${this.username}`);
        // console.log(this);
    }
}
// console.log(user.getUserDetails());
function User(username,logincount,IsloggedIn){
     this.username=username;
     this.loginCount=logincount;
     this.IsloggedIn=IsloggedIn
    //  return this 
    this.greeting=function(){
        console.log(`Welcome ${this.username}`);
    }
}

const userOne =new User("hitesh",12,true)
const usertwo =new User("suyash",178,false)

console.log(userOne);
console.log(usertwo); 

 









