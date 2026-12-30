// La interfaz solo refleja el permiso devuelto por el Worker.
export function isAdminEntitlement(user, subscription) {
  return !!user?.uid && user.emailVerified === true &&
    subscription?.uid === user.uid && subscription.role === "ADMIN" &&
    subscription.is_admin === true && subscription.access_source === "admin" &&
    subscription.plan === "ACADEMIA_PRO" && subscription.active === true;
}
export function subscriptionForUser(user, subscription) {
  if (!user?.uid || !subscription || subscription.uid !== user.uid) return null;
  const adminMarker = subscription.role === "ADMIN" || subscription.is_admin === true ||
    subscription.access_source === "admin";
  if (adminMarker && !isAdminEntitlement(user, subscription)) return null;
  return subscription;
}
export function subscriptionFallback(user, previous) {
  const sub = subscriptionForUser(user, previous);
  // No mantener un permiso ADMIN anterior si el servidor deja de confirmarlo.
  if (sub && !isAdminEntitlement(user, sub)) return sub;
  return { uid:user?.uid || null, status:"none", active:false, plan:null, role:"DEMO", is_admin:false, is_demo:true };
}
