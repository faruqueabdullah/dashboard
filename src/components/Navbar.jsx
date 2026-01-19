export default function Navbar() {
  return (
    <div className="flex items-center w-full">
      <div className="navLogo p-5 flex items-center gap-2">
        <img src="../../logo.svg" alt="logo_image" className="w-7" />
        <h1 className="font-semibold">Admin</h1>
      </div>
      <div className=" navLinks flex items-center justify-end gap-4 p-5 w-full">
        <img src="../../search.svg" alt="search_icon" />
        <img src="../../app.svg" alt="app_icon" />
        <img src="../../expand.svg" alt="expand_icon" />
        <div className="notification relative">
          <img src="../../notifications.svg" alt="notification_icon" />
          <span className="absolute rounded-full bg-red-600 -top-2 -right-2 text-[10px] w-4 flex items-center justify-center">1</span>
        </div>
        <div className="relative flex items-center gap-2 px-3">
          <img
            src="../../noavatar.png"
            alt="admin_image"
            className="w-5 rounded-full"
          />
          <span>faruque</span>
        </div>
        <img src="../../setting.svg" alt="setting_icon" />
      </div>
    </div>
  );
}
