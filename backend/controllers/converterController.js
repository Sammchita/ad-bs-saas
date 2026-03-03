const converter =
require("../utils/dateConverter");

exports.adToBs=(req,res)=>{

 const {date}=req.body;

 const result=
 converter.adToBs(date);

 res.json({bs:result});
}