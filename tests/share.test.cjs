const test=require('node:test');
const assert=require('node:assert/strict');
const {serializeState,deserializeState,buildShareUrl}=require('../.margin-test/share.js');
const {calculateMargin}=require('../.margin-test/calc.js');
const input={salePrice:20000,receivedShipping:3000,cost:18500,shipOut:3500,packaging:0,adCostPerOrder:0,otherVariable:0,returnRate:0,returnShipBack:0,baseFeeRate:.03,linkageFeeRate:.03,shippingFeeRate:.03,taxType:'general',vatRate:0,platformFeeRate:.03,paymentFeeRate:.03,extraFeeRate:0};
test('new share link preserves every input without sending values in the request URL',()=>{
 const state={platform:'smartstore',inputData:input};
 const u=new URL(buildShareUrl('https://seller-margin-lab.vercel.app',state));
 assert.equal(u.search,''); assert.equal(u.pathname,'/');
 assert.deepEqual(deserializeState(new URLSearchParams(u.hash.slice(1))),state);
 assert.equal(calculateMargin(deserializeState(new URLSearchParams(u.hash.slice(1))).inputData).netProfit,-290);
});
test('existing query links remain readable',()=>{
 const q=new URLSearchParams(serializeState({platform:'coupang',inputData:input}));
 assert.equal(deserializeState(q).platform,'coupang');
 assert.deepEqual(deserializeState(q).inputData,input);
});
test('legacy fee keys do not get shadowed by absent modern keys',()=>{
 const q=new URLSearchParams('platform=smartstore&platformFeeRate=0.03&paymentFeeRate=0.02');
 assert.equal(deserializeState(q).inputData.baseFeeRate,.03);
 assert.equal(deserializeState(q).inputData.linkageFeeRate,.02);
 q.set('baseFeeRate','0'); assert.equal(deserializeState(q).inputData.baseFeeRate,0);
});
test('malformed links cannot inject nonfinite numbers or tax types',()=>{
 const q=new URLSearchParams('platform=smartstore&salePrice=Infinity&cost=-1&shipOut=NaN&taxType=bad');
 const r=deserializeState(q);assert.equal(r.inputData.salePrice,0);assert.equal(r.inputData.cost,0);assert.equal(r.inputData.shipOut,0);assert.equal(r.inputData.taxType,'general');
 assert.equal(deserializeState(new URLSearchParams('platform=invalid')),null);
});
test('learning example: advertising ROAS 400 percent can lose money',()=>{
 const r=calculateMargin({...input,salePrice:30000,receivedShipping:0,cost:19000,shipOut:3000,packaging:500,baseFeeRate:.05,linkageFeeRate:0,adCostPerOrder:7500});
 assert.equal(r.netProfit,-1500);assert.equal(10*r.netProfit,-15000);
});
test('learning examples: break even, fees, free shipping and returns',()=>{
 assert.equal(calculateMargin(input).bep,20309);
 assert.equal(calculateMargin({...input,salePrice:20308}).netProfit<0,true);
 assert.equal(calculateMargin({...input,linkageFeeRate:.01}).totalFees,890);
 assert.equal(calculateMargin({...input,salePrice:23000,receivedShipping:0}).netProfit,-380);
 assert.equal(calculateMargin({...input,returnRate:5,returnShipBack:4000}).expectedReturnCost,200);
});
