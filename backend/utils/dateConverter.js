const NepaliDate = require("nepali-date-converter");

exports.adToBs = (date)=>{

 const nd = new NepaliDate(date);

 return nd.format("YYYY-MM-DD");

}
exports.bsToAd = (year,month,day)=>{

 const nd = new NepaliDate();

 nd.setDateBS(year,month,day);

 return nd.getDate().toISOString();

}