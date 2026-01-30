import { userRows } from "../../../data";
import Table from "../../components/Table";

export default function Users() {
  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "avatar",
      headerName: "Avatar",
      width: 100,
      renderCell: (image) => {
        return <img src={image.row.img || "./noavatar.png"} alt="avatar" style={{width:30, height:30, borderRadius:'100%', objectFit:'cover'}}/>
      },
    },
    {
      field: "firstName",
      headerName: "First name",
      width: 150,
      editable: true,
    },
    {
      field: "lastName",
      headerName: "Last name",
      width: 150,
      editable: true,
    },
    {
      field: "email",
      headerName: "Email",
      sortable: false,
      width: 180,
    },
    {
      field: "phone",
      headerName: "Phone",
      type:"text",
      sortable: false,
      width: 130,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: () => {
        return <div className="actions flex gap-2 items-center h-full">
          <div className="view"><img className="cursor-pointer" src="./view.svg" alt="view" /></div>
          <div className="delete"><img className="cursor-pointer" src="./delete.svg" alt="delete" /></div>
        </div>
      },
    },
  ];
  return (
    <div className="users">
        <div className="info">
            <h1>Users</h1>
            <button>click</button>
        </div>     
        <Table columns={columns} rows={userRows}/>
    </div>
  )
}
