import { useState } from "react";
import { userRows } from "../../../data";
import Add from "../../components/Add";
import Table from "../../components/Table";

export default function Users() {

  

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "avatar",
      headerName: "Avatar",
      width: 100,
      renderCell: (params) => {
        // console.log(params)
        return (
          <img
            src={params.row.img || "./noavatar.png"}
            alt="avatar"
            style={{
              width: 30,
              height: 30,
              borderRadius: "100%",
              objectFit: "cover",
            }}
          />
        );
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
      type: "text",
      sortable: false,
      width: 130,
    },
    {
      field: "createdAt",
      headerName: "CreatedAt",
      type: "text",
      sortable: false,
      width: 130,
    },
    {
      field: "verified",
      headerName: "Verified",
      type: "boolean",
      sortable: false,
      width: 130,
    },
  ];

  const[isClicked, setIsClicked] = useState(false)

  return (
    <div className="users">
      <div className="info flex gap-5 py-2">
        <h1 className="text-2xl">Users</h1>
        <button onClick={()=>setIsClicked(true)} className="bg-white rounded-sm text-black w-24 cursor-pointer p-1">
          Add users
        </button>
      </div>
      <Table page={"user"} columns={columns} rows={userRows} />
      {isClicked && <Add page={"user"} setIsClicked={setIsClicked} columns={columns}/>}
    </div>
  );
}
