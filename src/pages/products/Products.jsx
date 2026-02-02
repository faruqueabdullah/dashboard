import { products } from "../../../data";
import Table from "../../components/Table";

export default function Products() {
  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "image",
      headerName: "Image",
      width: 100,
      renderCell: (params) => {
        console.log(params)
        return (
          <img
            src={params.row.img || "./noavatar.png"}
            alt="product"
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
      field: "title",
      headerName: "Title",
      width: 150,
      editable: true,
    },
    {
      field: "color",
      headerName: "Color",
      width: 150,
      editable: true,
    },
    {
      field: "producer",
      headerName: "Producer",
      sortable: false,
      width: 180,
    },
    {
      field: "price",
      headerName: "Price",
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
      field: "inStock",
      headerName: "InStock",
      type: "boolean",
      sortable: false,
      width: 130,
    },
  ];

  return (
    <div className="products">
      <div className="info flex gap-5 py-2">
        <h1 className="text-2xl">Products</h1>
        <button className="bg-white rounded-sm text-black w-32 cursor-pointer p-1">
          Add Products
        </button>
      </div>
      <Table page={"product"} columns={columns} rows={products} />
    </div>
  );
}
