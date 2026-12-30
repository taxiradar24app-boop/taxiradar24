import React,{createContext,useContext,useEffect,useMemo,useState} from "react";
import {useAuth} from "@/context/AuthContext";
import {canUseStudentSupport,badgeText} from "./supportModel";
import {supportRequest} from "./supportApi";
import "./support.css";

const Context=createContext({enabled:false,admin:false,count:0,refresh:()=>{}});
export function useSupportNotifications(){return useContext(Context);}
export function SupportBadge({count,overlay=false}){
 const text=badgeText(count);
 if(!text)return null;
 return <span className={"tr24-support-badge"+(overlay?" tr24-support-badge-overlay":"")} aria-label={count+" mensajes sin leer"}>{text}</span>;
}
export function SupportNotificationsProvider({children}){
 const {user,userData,isAdmin,loading,subscriptionLoading}=useAuth();
 const admin=isAdmin===true;
 const eligible=!!user?.uid&&!loading&&!subscriptionLoading&&(admin||canUseStudentSupport(user,userData));
 const key=eligible?user.uid+":"+(admin?"admin":"student"):null;
 const [snapshot,setSnapshot]=useState(null),[version,bump]=useState(0);
 useEffect(()=>{
  if(!key)return;
  let alive=true,busy=false;
  const controller=new AbortController();
  async function poll(){
   if(busy||document.hidden)return;
   busy=true;
   try{
    const path=admin?"/academy/admin/support/unread":"/academy/support/unread";
    const data=await supportRequest(user,path,{signal:controller.signal});
    if(alive)setSnapshot({key,count:Number.isSafeInteger(data.unread)&&data.unread>=0?data.unread:0,denied:false});
   }catch(e){if(alive&&e.status===403)setSnapshot({key,count:0,denied:true});}
   finally{busy=false;}
  }
  poll();
  const interval=setInterval(poll,30000);
  document.addEventListener("visibilitychange",poll);
  return()=>{alive=false;controller.abort();clearInterval(interval);document.removeEventListener("visibilitychange",poll);};
 },[key,user,admin,version]);
 const value=useMemo(()=>({enabled:!!key&&!(snapshot?.key===key&&snapshot.denied),admin:!!key&&admin,count:key&&snapshot?.key===key?snapshot.count:0,refresh:()=>bump(n=>n+1)}),[key,admin,snapshot]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
