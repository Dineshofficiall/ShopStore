import React, { useRef, useState } from "react";
import {
  DataGrid,
  type GridColDef,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { useMediaQuery, useTheme } from "@mui/material";
import { shades } from "../../theme/shades";

// styles
import { spaceBetween } from "../../styles/ReuseableStyles";
import { mediumText, overFlowText } from "../../styles/reuseableFontSize";

// component
import DropDownCell from "../dropDown/DropDownCell";
import BoxComponent from "../box/BoxComponent";
import { ButtonComp } from "../button/ButtonComp";
import TypoComp from "../typography/TypoComp";
import InputComponent from "../input/InputComponent";

// icon
import { SearchOutlinedIcon } from "../../constant/Icon";

interface tableHeadingProp {
  tableHeading?: string;
}

const DataGridTable: React.FC<tableHeadingProp> = ({ tableHeading = "" }) => {
  console.log("table - ", tableHeading);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("xl"));
  const res = isMobile ? { width: 200 } : { flex: 1 };

  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [filteredRows, setFilteredRows] = useState<any[]>([]);
  const inputRef = useRef<string>("");
  const DropDownValue = [
    "Order Request",
    "Confirmed",
    "Shipping",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Return Initiated",
    "Returned Approved",
    "Returned Rejected",
    "Returned Pickup Scheduled",
    "Returned In Transit",
    "Returned Delivered",
    "Fully Refunded",
  ];

  const rows = [
    {
      id: 1,
      userId: "U1001",
      productName: "Product A",
      price: 29.99,
      dropDownStatus: "Order Request",
      address:
        "loremdlkjfa dskljdsal; fjdslkfj dsaljf;lsdj flkjsdlfj sdl;ajfl;dsj lkcj saljflkdsjf;jelkfjasdlkfjlksdajfl;ds fdslfjlsd",
      pincode: "560001",
      isEditable: false,
    },
    {
      id: 2,
      userId: "U1002",
      productName: "Product B",
      price: 49.99,
      dropDownStatus: "Delivered",
      address: "24 Connaught Place, New Delhi",
      pincode: "110001",
      isEditable: true,
    },
    {
      id: 3,
      userId: "U1003",
      productName: "Product C",
      price: 19.99,
      dropDownStatus: "Pending",
      address: "5 Park Street, Kolkata, West Bengal",
      pincode: "700016",
      isEditable: false,
    },
    {
      id: 4,
      userId: "U1004",
      productName: "Product D",
      price: 39.99,
      dropDownStatus: "Order Request",
      address: "18 T Nagar, Chennai, Tamil Nadu",
      pincode: "600017",
      isEditable: true,
    },
    {
      id: 5,
      userId: "U1005",
      productName: "Product E",
      price: 25.49,
      dropDownStatus: "Delivered",
      address: "7 Law Garden, Ahmedabad, Gujarat",
      pincode: "380009",
      isEditable: false,
    },
    {
      id: 6,
      userId: "U1006",
      productName: "Product F",
      price: 59.99,
      dropDownStatus: "Pending",
      address: "9 FC Road, Pune, Maharashtra",
      pincode: "411004",
      isEditable: true,
    },
    {
      id: 7,
      userId: "U1007",
      productName: "Product G",
      price: 34.99,
      dropDownStatus: "Order Request",
      address: "15 Banjara Hills, Hyderabad, Telangana",
      pincode: "500034",
      isEditable: false,
    },
    {
      id: 8,
      userId: "U1008",
      productName: "Product H",
      price: 44.49,
      dropDownStatus: "Delivered",
      address: "8 Sector 17, Chandigarh",
      pincode: "160017",
      isEditable: true,
    },
    {
      id: 9,
      userId: "U1009",
      productName: "Product I",
      price: 27.99,
      dropDownStatus: "Pending",
      address: "10 Hazratganj, Lucknow, Uttar Pradesh",
      pincode: "226001",
      isEditable: false,
    },
    {
      id: 10,
      userId: "U1010",
      productName: "Product J",
      price: 29.99,
      dropDownStatus: "Delivered",
      address: "23 Civil Lines, Jaipur, Rajasthan",
      pincode: "302006",
      isEditable: true,
    },
    {
      id: 11,
      userId: "U1011",
      productName: "Product K",
      price: 32.99,
      dropDownStatus: "Order Request",
      address: "17 MG Road, Indore, Madhya Pradesh",
      pincode: "452001",
      isEditable: false,
    },
    {
      id: 12,
      userId: "U1012",
      productName: "Product L",
      price: 22.49,
      dropDownStatus: "Pending",
      address: "14 Fraser Road, Patna, Bihar",
      pincode: "800001",
      isEditable: true,
    },
    {
      id: 13,
      userId: "U1013",
      productName: "Product M",
      price: 47.99,
      dropDownStatus: "Delivered",
      address: "11 VIP Road, Guwahati, Assam",
      pincode: "781015",
      isEditable: false,
    },
    {
      id: 14,
      userId: "U1014",
      productName: "Product N",
      price: 39.99,
      dropDownStatus: "Order Request",
      address: "5 Lalpur, Ranchi, Jharkhand",
      pincode: "834001",
      isEditable: true,
    },
    {
      id: 15,
      userId: "U1015",
      productName: "Product O",
      price: 33.49,
      dropDownStatus: "Pending",
      address: "9 MG Road, Coimbatore, Tamil Nadu",
      pincode: "641018",
      isEditable: false,
    },
    {
      id: 16,
      userId: "U1016",
      productName: "Product P",
      price: 26.99,
      dropDownStatus: "Delivered",
      address: "6 VIP Road, Bhubaneswar, Odisha",
      pincode: "751015",
      isEditable: true,
    },
    {
      id: 17,
      userId: "U1017",
      productName: "Product Q",
      price: 28.99,
      dropDownStatus: "Order Request",
      address: "8 Gandhi Maidan, Patna, Bihar",
      pincode: "800001",
      isEditable: false,
    },
    {
      id: 18,
      userId: "U1018",
      productName: "Product R",
      price: 49.99,
      dropDownStatus: "Delivered",
      address: "19 Salt Lake, Kolkata, West Bengal",
      pincode: "700091",
      isEditable: true,
    },
    {
      id: 19,
      userId: "U1019",
      productName: "Product S",
      price: 35.99,
      dropDownStatus: "Pending",
      address: "3 MG Road, Ernakulam, Kerala",
      pincode: "682016",
      isEditable: false,
    },
    {
      id: 20,
      userId: "U1020",
      productName: "Product T",
      price: 41.49,
      dropDownStatus: "Order Request",
      address: "21 Race Course Road, Bengaluru, Karnataka",
      pincode: "560001",
      isEditable: true,
    },
  ];

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      ...res,
    },
    {
      field: "userId",
      headerName: "User ID",
      ...res,
    },
    {
      field: "productName",
      headerName: "Product Name",
      ...res,
    },
    {
      field: "price",
      headerName: "Price",
      ...res,
    },
    {
      field: "dropDownStatus",
      headerName: "Order Status",
      ...res,
      renderCell: (params: GridRenderCellParams) => {
        const isEditable = params.row.isEditable;
        return isEditable ? (
          <DropDownCell value={params.value} options={DropDownValue} />
        ) : (
          <BoxComponent>
            <TypoComp sxObj={{ fontWeight: 500, fontSize: "0.9rem", pl: 1 }}>
              {params.value}
            </TypoComp>
          </BoxComponent>
        );
      },
    },
    {
      field: "address",
      headerName: "Address",
      ...res,
      renderCell: (params: GridRenderCellParams) => (
        <TypoComp
          component="address"
          variant="body1"
          sxObj={{ ...overFlowText, fontSize: "0.9rem", fontWeight: 500 }}
        >
          {params.value}
        </TypoComp>
      ),
    },
    {
      field: "pincode",
      headerName: "Pincode",
      ...res,
    },
    {
      field: "isEditable",
      headerName: "Actions",
      ...res,
      renderCell: (params: GridRenderCellParams) =>
        params.value ? (
          <ButtonComp variant="outlined" sxObj={{ width: "100px" }}>
            Approved
          </ButtonComp>
        ) : (
          <ButtonComp variant="contained" sxObj={{ width: "100px" }}>
            Edit
          </ButtonComp>
        ),
    },
  ];

  const handleSelectionChange = (selectionModel: any) => {
    const selectedIDs = Array.from(selectionModel?.ids ?? []);
    const selectedData = rows.filter((row) => selectedIDs.includes(row.id));

    setSelectedRows(selectedData);
  };

  const handleSubmitChanges = () => {
    console.log("Values - ", selectedRows);
  };

  const handleTableSearchInput = (value: string) => {
    inputRef.current = value;
    const filteredValues = rows.filter(
      (item) =>
        item &&
        Object.values(item).some((key) =>
          key.toString().toLowerCase().includes(value.toLowerCase())
        )
    );
    setFilteredRows(filteredValues);
  };

  return (
    <BoxComponent
      sxObj={{
        p: { xs: 1.5, lg: 3 },
        borderRadius: 5,
        bgcolor: theme.palette.mode === "light" ? "#FFFFFF" : "#212121",
        boxShadow: `0.5px 0.1px 3px 4px ${theme.palette.background.paper}`,
      }}
    >
      {tableHeading !== "" && (
        <TypoComp
          component={"main"}
          variant="h6"
          sxObj={{ fontWeight: 600, ...mediumText, fontSize: { lg: 25 } }}
        >
          {tableHeading}
        </TypoComp>
      )}
      <BoxComponent
        sxObj={{
          p: { xs: 1.5, md: 2 },
          ...spaceBetween,
        }}
      >
        <InputComponent
          inputWidth={{
            xs: "100%",
            sm: "30%",
            md: "40%",
            lg: "25%",
            xl: "20%",
          }}
          placeHolder="search"
          iconName={SearchOutlinedIcon}
          isInputDisabled={selectedRows.length > 0 ? true : false}
          onChangeFn={(e) => handleTableSearchInput(e.target.value)}
        />
        {selectedRows.length > 0 && (
          <ButtonComp onClick={handleSubmitChanges}>Save Changes</ButtonComp>
        )}
      </BoxComponent>
      <DataGrid
        rows={filteredRows.length > 0 ? filteredRows : rows}
        rowHeight={60}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 7, page: 0 },
          },
        }}
        pageSizeOptions={[7, 14, 20]}
        disableRowSelectionOnClick
        autoHeight
        disableColumnResize
        disableColumnMenu
        checkboxSelection={true}
        isRowSelectable={(params) => params.row.isEditable === true}
        onRowSelectionModelChange={handleSelectionChange}
        // custom styling based on needs
        getRowClassName={(params) => {
          const colorClass =
            params.indexRelativeToCurrentPage % 2 === 0
              ? "row-color-a"
              : "row-color-b";
          const editableClass = params.row.isEditable
            ? "editable-row"
            : "non-editable-row";
          return `${colorClass} ${editableClass}`; // combine both classes
        }}
        sx={{
          borderRadius: 2,
          border: `1px solid ${theme.palette.primary.light}`,
          boxShadow: 2,
          maxHeight: "65vh",
          overflowY: "auto",
          overflowX: "auto",
          scrollBehavior: "smooth",

          // ✅ HIDE SCROLLBARS CROSS-BROWSER (added)
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE + Edge
          "&::-webkit-scrollbar": {
            width: 0,
            height: 0,
          },
          "& *::-webkit-scrollbar": {
            width: 0,
            height: 0,
          },

          "& .MuiDataGrid-virtualScroller": {
            overflowY: "auto !important",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              width: 0,
              height: 0,
            },
          },
          "& .MuiDataGrid-main": {
            overflow: "auto !important",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              width: 0,
              height: 0,
            },
          },

          // 🧩 keep your existing color palette & styles below as-is
          "& .non-editable-row .MuiDataGrid-cellCheckbox": {
            display: "flex",
            visibility: "hidden",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: theme.palette.primary.main,
          },
          "& .MuiDataGrid-columnHeader": {
            color:
              theme.palette.mode === "light"
                ? theme.palette.primary.contrastText
                : "#000000",
            fontSize: "1rem",
            fontWeight: "600",
            backgroundColor: theme.palette.primary.main,
          },
          "& .MuiDataGrid-columnHeaderCheckbox .MuiCheckbox-root": {
            color: "#FFFFFF",
            "&.Mui-checked": { color: "#FFFFFF" },
            "& .MuiSvgIcon-root": { fill: "#FFFFFF" },
          },
          "& .MuiDataGrid-columnSeparator": {
            color: "#FFFFFF",
            opacity: 1,
          },
          "& .row-color-a": {
            backgroundColor:
              theme.palette.mode === "light"
                ? shades.Primary[100]
                : shades.Primary[300],
          },
          "& .row-color-b": {
            backgroundColor:
              theme.palette.mode === "light"
                ? shades.Primary[200]
                : shades.Primary[400],
          },
          "& .MuiDataGrid-cell": {
            fontSize: "1rem",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            color: theme.palette.primary.dark,
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor:
              theme.palette.mode === "light"
                ? shades.Primary[300]
                : shades.Primary[500],
            transition: "background-color 0.2s ease",
          },
          "& .MuiDataGrid-row.Mui-selected": {
            backgroundColor: `${theme.palette.primary.light} !important`,
          },
          "& .MuiDataGrid-row.Mui-selected:hover": {
            backgroundColor: `${
              theme.palette.mode === "light"
                ? shades.Primary[500]
                : shades.Primary[600]
            } !important`,
          },
          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },
          "& .MuiCheckbox-root": {
            color: theme.palette.primary.dark,
            "&.Mui-checked": { color: theme.palette.primary.main },
            "& .MuiSvgIcon-root": { fill: theme.palette.primary.main },
          },
          "& .MuiDataGrid-footerContainer": {
            backgroundColor:
              theme.palette.mode === "light"
                ? shades.Primary[100]
                : shades.Primary[1100],
            color:
              theme.palette.mode === "light"
                ? theme.palette.primary.dark
                : "#fff",
            fontWeight: "600",
            borderTop: `1px solid ${theme.palette.primary.light}`,
            minHeight: "52px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: theme.spacing(0, 2),
          },
          "& .MuiTablePagination-root": {
            color:
              theme.palette.mode === "light"
                ? theme.palette.primary.dark
                : "#fff",
          },
          "& .MuiTablePagination-actions .MuiButtonBase-root": {
            color:
              theme.palette.mode === "light"
                ? theme.palette.primary.dark
                : "#fff",
          },
        }}
      />
    </BoxComponent>
  );
};

export default DataGridTable;
