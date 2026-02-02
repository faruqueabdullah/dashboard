import { DataGrid } from "@mui/x-data-grid";
import { Link } from "react-router-dom";

export default function Table(props) {

  function handleDelete(id) {
    // make api call to delte the row
    console.log(`Id : ${id} is deleted.`);
  }
  // the reason behind adding this column in the table component is to make it dynammic. Because this column contain button that take us to another page and show details of the users/products etc.
  const action = {
    field: "actions",
    headerName: "Actions",
    width: 100,
    renderCell: (params) => {
      // console.log(params)
      return (
        <div className="actions flex gap-2 items-center h-full">
          <Link to={`/${props.page}/${params.row.id}`}>
            <img className="cursor-pointer" src="./view.svg" alt="view" />
          </Link>
          <div className="delete">
            <img
              className="cursor-pointer"
              src="./delete.svg"
              alt="delete"
              onClick={() => {
                handleDelete(params.row.id);
              }}
            />
          </div>
        </div>
      );
    },
  };

  return (
    <div className="userdata w-full">
      <DataGrid
        rows={props.rows}
        columns={[...props.columns, action]}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        showToolbar={true}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
        pageSizeOptions={[5]}
        checkboxSelection
        disableRowSelectionOnClick
        disableColumnFilter
        disableDensitySelector
        disableColumnSelector
      />
    </div>
  );
}
