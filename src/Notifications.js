function Notifications() {
  const notifications = 5; 
  return (
    <div>
      {notifications > 0 && <p>Vous avez {notifications} notification(s)</p>}
    </div>
  );
}

export default Notifications;