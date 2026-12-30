import test from 'node:test';
import assert from 'node:assert/strict';
import {isAdminEntitlement,subscriptionForUser,subscriptionFallback} from '../../src/services/adminAccess.js';
const admin={uid:'a',emailVerified:true},demo={uid:'b',emailVerified:true};
const grant={uid:'a',role:'ADMIN',is_admin:true,access_source:'admin',plan:'ACADEMIA_PRO',active:true};
test('ADMIN backend response grants PRO and ADMIN',()=>{
 assert.equal(isAdminEntitlement(admin,grant),true);
 assert.equal(subscriptionForUser(admin,grant).active,true);
});
test('switch account discards cached ADMIN and paid access',()=>{
 assert.equal(subscriptionForUser(demo,grant),null);
 assert.equal(subscriptionForUser(demo,{uid:'a',active:true}),null);
 assert.equal(subscriptionForUser(null,grant),null);
});
test('email unverified or inconsistent markers do not grant ADMIN',()=>{
 assert.equal(subscriptionForUser({...admin,emailVerified:false},grant),null);
 for(const patch of [{is_admin:false},{role:'PRO'},{access_source:'stripe'},{active:false}]){
  assert.equal(isAdminEntitlement(admin,{...grant,...patch}),false);
  assert.equal(subscriptionForUser(admin,{...grant,...patch}),null);
 }
});
test('ADMIN loses cached entitlement on API failure',()=>{
 assert.equal(subscriptionFallback(admin,grant).active,false);
 assert.equal(subscriptionFallback(demo,grant).is_admin,false);
});
test('normal paid and demo responses retain existing behavior',()=>{
 const paid={uid:demo.uid,active:true,plan:'ACADEMIA_PRO'};
 const free={uid:demo.uid,active:false};
 assert.equal(subscriptionForUser(demo,paid),paid);
 assert.equal(subscriptionFallback(demo,paid),paid);
 assert.equal(subscriptionForUser(demo,free),free);
 assert.equal(isAdminEntitlement(demo,paid),false);
});
test('local userData role or UID alone do not grant ADMIN',()=>{
 assert.equal(isAdminEntitlement({...admin,role:'ADMIN'},null),false);
 assert.equal(isAdminEntitlement(admin,{uid:'a',role:'ADMIN',active:true}),false);
});
