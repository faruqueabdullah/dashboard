import { topDealUsers } from "../../data"

export default function Topbar() {
  return (
    <div className="topDealContainer">
      <h1 className="text-2xl font-bold pb-5">Top Deal Users</h1>
      <div className="lists flex flex-col gap-5">
        {
            topDealUsers.map((list)=>{
                return(<div className="user flex gap-2">
                    <img src={list.img} alt="user_image" className="w-10 h-10 rounded-full" />
                    <div className="userDetails flex-1">
                        <h3 className="text-sm font-semibold">{list.username}</h3>
                        <p className="text-[12px]">{list.email}</p>
                    </div>
                    <div className="amount font-bold">${list.amount}</div>
                </div>)
            })
        }
      </div>
    </div>
  )
}
