import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name:{
        type:String,required:true
    },
    email:{
        type:String,required:true,unique:function(){
            return !this.isGoogleLoggedIn
        }
    },
    password:{
        type:String,required:function(){
            return !this.isGoogleLoggedIn
        }
    },
    isGoogleLoggedIn:{
        type:Boolean,default:false
    },
    profilePictureUrl:{
        type:String,default:""
    },
    driveData:{
        type:Object,default:{}
    }
},{
    timestamps:true
})

const UserModel = mongoose.model("user",userSchema)

export default UserModel