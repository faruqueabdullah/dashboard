import { Link } from "react-router-dom";
import { menu } from "../../data";

export default function Menu() {
  return (
    <div className="menu">
      {menu.map((items) => {
        return (
          <div className="items flex gap-2 flex-col mb-3" key={items.id}>
            <div className="title text-[10px] text-soft-color">
              {items.title.toUpperCase()}
            </div>
            {items.listItems.map((listitems) => {
              return (
                <Link
                  to={listitems.url}
                  key={listitems.id}
                  className="flex gap-2 items-center p-2 w-full hover:cursor-pointer hover:bg-soft-bg"
                >
                  <img
                    className="w-5 h-5 bg-cover"
                    src={`../../${listitems.icon}`}
                    alt="home_image"
                  />
                  <div className="itemtitle">{listitems.title}</div>
                </Link>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
