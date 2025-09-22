import mongoose , {Schema, modelNames} from "mongoose";

const tweetSchema = new Schema({
    content:{
        type:String,
        required:true,
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }, 

},{timestamps:true})

export const Tweet = mongoose.model.Schema("Tweet",tweetSchema)