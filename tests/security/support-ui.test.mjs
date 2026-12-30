import test from 'node:test';
import assert from 'node:assert/strict';
import {canUseStudentSupport,mergeMessages,badgeText} from '../../src/Support/supportModel.js';
test('only registered verified users may open student menu',()=>{
 const user={uid:'a',emailVerified:true};
 assert.equal(canUseStudentSupport(user,{uid:'a'}),true);
 assert.equal(canUseStudentSupport(user,null),false);
 assert.equal(canUseStudentSupport(user,{uid:'b'}),false);
 assert.equal(canUseStudentSupport({...user,isAnonymous:true},{uid:'a'}),false);
 assert.equal(canUseStudentSupport({...user,emailVerified:false},{uid:'a'}),false);
 assert.equal(canUseStudentSupport({...user,emailVerified:false,phoneNumber:'+34600000000'},{uid:'a'}),true);
});
test('history merges older and latest without duplicates',()=>{
 assert.deepEqual(mergeMessages([{id:2},{id:3}],[{id:1},{id:3,text:'updated'}]),[{id:1},{id:2},{id:3,text:'updated'}]);
});
test('unread badge caps display and rejects invalid values',()=>{
 assert.equal(badgeText(0),'');assert.equal(badgeText(3),'3');assert.equal(badgeText(100),'99+');assert.equal(badgeText(-1),'');
});
