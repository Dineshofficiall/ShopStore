import React, { useState } from "react";
import { Divider, useMediaQuery, useTheme } from "@mui/material";

// component
import BoxComponent from "../../components/box/BoxComponent";
import DataGridTable from "../../components/dataGridTable/DataGridTable";
import GridContainerComponent from "../../components/grid/GridContainerComponent";
import GridItemComponent from "../../components/grid/GridItemComponent";
import TypoComp from "../../components/typography/TypoComp";

// styles
import {
  center,
  spaceBetween,
  spaceEvenly,
} from "../../styles/ReuseableStyles";
import { mediumText, overFlowText } from "../../styles/reuseableFontSize";

// icons
import {
  ArrowLeft,
  Home,
  People,
  Products,
  RightArrow,
  Shipping,
} from "../../constant/Icon";
import StackComp from "../../components/stack/StackComp";
import { Outlet, useNavigate } from "react-router-dom";

const Admin: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [subNav, setSubNav] = useState<string[]>([]);
  const [subNavName, setSubNavName] = useState<string>("");
  const [isExpandNav, setIsExpandNav] = useState<boolean>(true);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const nav = [
    { title: "Home", Icon: Home, path: "" },
    { title: "Users", Icon: People, path: "" },
    { title: "Products", Icon: Products, path: "" },
    { title: "Orders", Icon: Shipping, path: "" },
  ];
  const subNavbar = {
    Users: ["Users", "Create", "Update", "Delete"],
    Products: ["Sync", "Update", "Delete"],
    Orders: ["Update", "Delete"],
  };

  const handleSubMenu = (title: string) => {
    const res = subNavbar[title as keyof typeof subNavbar];
    setSubNav(res);
    if (title === subNavName) {
      setSubNavName("");
    } else {
      setSubNavName(title);
    }
  };
  const handleToggleAppBar = () => {
    setIsExpandNav((prev) => !prev);
  };

  const handleToggleSubMenu = (subTitle: string) => {
    navigate(`${subNavName}/${subTitle}`);
  };
  return (
    <StackComp direction="row" sxObj={{ width: "100%" }}>
      {!isMobile && (
        <TypoComp
          component={"section"}
          variant="body1"
          sxObj={{
            height: "84.5vh",
            bgcolor: theme.palette.mode === "light" ? "#FFFFFF" : "#212121",
            borderRight: "1px solid #0000002e",
            width: !isExpandNav ? 350 : 60,
            display: "flex",
            justifyContent: isExpandNav ? "flex-end" : "space-between",
            flexDirection: "column",
          }}
        >
          {!isExpandNav && (
            <BoxComponent
              sxObj={{
                p: 2.5,
                "&:hover": { cursor: "pointer" },
              }}
            >
              {nav.map((item, index) => (
                <TypoComp component="nav" variant="body1" key={index}>
                  <BoxComponent
                    sxObj={{ ...spaceBetween, transition: "all 0.4s ease" }}
                    onClick={() => handleSubMenu(item.title)}
                  >
                    <BoxComponent
                      sxObj={{
                        borderRadius: 5,
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        my: 1,
                      }}
                    >
                      {item.Icon && <item.Icon sx={{ fontSize: "1.3rem" }} />}
                      <TypoComp
                        component="header"
                        variant="h6"
                        sxObj={{ ...mediumText, mr: 2 }}
                      >
                        {item.title}
                      </TypoComp>
                    </BoxComponent>
                    <RightArrow />
                  </BoxComponent>

                  {subNav?.length > 0 && subNavName === item.title && (
                    <BoxComponent
                      sxObj={{
                        display: "flex",
                        flexDirection: "column",
                        ml: 5,
                        transition: "all 0.4s ease",
                      }}
                    >
                      {subNav.map((subItem, subIndex) => (
                        <TypoComp
                          key={subIndex}
                          component="header"
                          variant="h6"
                          sxObj={{ my: 0.5, fontSize: "1rem", fontWeight: 500 }}
                          handleClick={() => handleToggleSubMenu(subItem)}
                        >
                          {subItem}
                        </TypoComp>
                      ))}
                    </BoxComponent>
                  )}
                </TypoComp>
              ))}
            </BoxComponent>
          )}

          <StackComp direction="column" sxObj={{ bottom: 0 }}>
            <Divider
              variant={"fullWidth"}
              sx={{
                my: 2,
                bgcolor: theme.palette.secondary.main,
                height: "2px",
              }}
            />
            <BoxComponent
              sxObj={{
                display: "flex",
                justifyContent: "flex-end",
                p: 1,
                pt: 0,
                "&:hover": {
                  cursor: "pointer",
                },
              }}
            >
              <BoxComponent
                onClick={handleToggleAppBar}
                sxObj={{
                  height: 40,
                  width: 40,
                  ...center,
                  borderRadius: 10,
                  boxShadow: `0px 0px 14px 1px ${
                    theme.palette.mode === "light"
                      ? theme.palette.primary.main
                      : theme.palette.primary.light
                  }`,
                }}
              >
                {!isExpandNav ? (
                  <ArrowLeft
                    sx={{
                      fontSize: "2rem",
                      justifyContent: "flex-end",
                      color:
                        theme.palette.mode === "light"
                          ? theme.palette.primary.main
                          : theme.palette.primary.light,
                    }}
                  />
                ) : (
                  <RightArrow
                    sx={{
                      fontSize: "2rem",
                      justifyContent: "flex-end",
                      color:
                        theme.palette.mode === "light"
                          ? theme.palette.primary.main
                          : theme.palette.primary.light,
                    }}
                  />
                )}
              </BoxComponent>
            </BoxComponent>
            <Divider
              variant={"fullWidth"}
              sx={{
                mt: 1,
                mb: 0.5,
                bgcolor: theme.palette.secondary.main,
                height: "2px",
              }}
            />
          </StackComp>
        </TypoComp>
      )}

      <GridContainerComponent
        sxObj={{
          ...spaceEvenly,
          width: "100%",
          height: "84.8vh",
          overflowY: "auto",
          bgcolor: theme.palette.mode === "light" ? "#e6e1f2b4" : "#434049b4",
          scrollBehavior: "smooth",
          p: { sm: 3 },
          "&::-webkit-scrollbar": {
            width: 6,
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: theme.palette.primary.main,
            transition: "background-color 0.3s ease",
            borderRadius: 8,
          },
        }}
      >
        <GridItemComponent
          sizingProp={{ xs: 11, sm: 11, md: 11, lg: 11, xl: 11.9 }}
        >
          <Outlet />
        </GridItemComponent>
      </GridContainerComponent>
    </StackComp>
  );
};
export default Admin;
