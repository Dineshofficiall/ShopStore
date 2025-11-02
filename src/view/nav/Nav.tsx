import React from "react";
import { Drawer, IconButton, useTheme, Divider } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { shades } from "../../theme/shades";

// Custom Components
import StackComp from "../../components/stack/StackComp";
import TypoComp from "../../components/typography/TypoComp";
import BoxComponent from "../../components/box/BoxComponent";
import AvatarComponent from "../../components/avatar/AvatarComponent";
import InputComponent from "../../components/input/InputComponent";
import { BadgeComp } from "../../components/badge/BadgeComp";
import GridContainerComponent from "../../components/grid/GridContainerComponent";
import GridItemComponent from "../../components/grid/GridItemComponent";

// Reusable styles
import {
  center,
  spaceEvenly,
  flexDirection,
  navGridSizing,
  spaceBetween,
} from "../../styles/ReuseableStyles";
import { smallerText, mediumText } from "../../styles/reuseableFontSize";

// Images / Icons
import Logo from "../../assets/logo/g10.png";
import {
  SearchOutlinedIcon,
  Profile,
  Wishlist,
  ShoppingCart,
  LightMode,
  DarkMode,
  Close,
  Home,
  People,
  Products,
  Shipping,
} from "../../constant/Icon";

// controller
import { nav } from "../../controller/nav";

const Nav: React.FC = () => {
  const theme = useTheme();
  const {
    drawerOpen,
    mobileSearchBarOpen,
    toggleDrawer,
    toggleMobileSearchBar,
    toggleTheme,
  } = nav();
  const days = 47;
  const hours = 6;
  const minutes = 22;
  const seconds = 20;
  const nava = [
    { title: "Home", Icon: Home, path: "" },
    { title: "Users", Icon: People, path: "" },
    { title: "Products", Icon: Products, path: "" },
    { title: "Orders", Icon: Shipping, path: "" },
  ];
  return (
    <React.Fragment>
      {/* -------------------- Module 1 -------------------- */}
      <StackComp
        direction="row"
        sxObj={{
          ...spaceEvenly,
          ...flexDirection,
          alignItems: "center",
          bgcolor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          p: 1,
          mb: 2,
          display: { xs: "none", sm: "flex" },
        }}
      >
        <TypoComp
          variant="body2"
          component="p"
          sxObj={{ fontWeight: "600", ...smallerText, textAlign: "justify" }}
        >
          FREE delivery & 40% Discount for next 3 orders! Place your 1st order
          in.
        </TypoComp>
        <BoxComponent sxObj={{ ...spaceEvenly, ...flexDirection }}>
          {" "}
          <TypoComp
            variant="body2"
            component="p"
            sxObj={{ mr: 1, color: "#ffffffb0" }}
          >
            {" "}
            Until the end of the sale:{" "}
          </TypoComp>{" "}
          <TypoComp variant="body1" component="div" sxObj={{ mr: 1 }}>
            {" "}
            <TypoComp
              variant="h6"
              component="span"
              sxObj={{ fontsize: "18px", fontWeight: "bold" }}
            >
              {" "}
              {days}{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="body2"
              component="span"
              sxObj={{ color: "#ffffffb0", mx: 0.5 }}
            >
              {" "}
              days{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="h6"
              component="span"
              sxObj={{ fontsize: "18px", fontWeight: "bold" }}
            >
              {" "}
              {hours}{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="body2"
              component="span"
              sxObj={{ color: "#ffffffb0", mx: 0.5 }}
            >
              {" "}
              hours{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="h6"
              component="span"
              sxObj={{ fontsize: "18px", fontWeight: "bold" }}
            >
              {" "}
              {minutes}{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="body2"
              component="span"
              sxObj={{ color: "#ffffffb0", mx: 0.5 }}
            >
              {" "}
              minutes{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="h6"
              component="span"
              sxObj={{ fontsize: "18px", fontWeight: "bold" }}
            >
              {" "}
              {seconds}{" "}
            </TypoComp>{" "}
            <TypoComp
              variant="body2"
              component="span"
              sxObj={{ color: "#ffffffb0", mx: 0.5 }}
            >
              {" "}
              seconds{" "}
            </TypoComp>{" "}
          </TypoComp>{" "}
        </BoxComponent>
      </StackComp>

      {/* -------------------- Module 2 -------------------- */}
      <GridContainerComponent
        sxObj={{
          ...spaceEvenly,
          bgcolor: theme.palette.background.paper,
          py: 1,
        }}
      >
        <GridItemComponent
          sizingProp={{ ...navGridSizing }}
          sxObj={{
            ...spaceEvenly,
            justifyContent: { xs: "space-evenly", sm: "center" },
          }}
        >
          {/* Mobile Menu Button */}
          <IconButton
            sx={{
              display: { xs: "flex", sm: "none" },
              color: theme.palette.text.primary,
              mr: 1,
            }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>

          <AvatarComponent
            alt={"ShopStore"}
            src={Logo}
            styleObj={{
              "&:hover": { cursor: "pointer" },
              width: "35px",
              height: "35px",
            }}
          />
          <BoxComponent sxObj={{ position: "relative", ml: 0.5 }}>
            <TypoComp
              variant="h6"
              component="h5"
              sxObj={{
                fontWeight: "700",
                color:
                  theme.palette.mode === "light"
                    ? theme.palette.primary.main
                    : theme.palette.primary.light,
                fontSize: "11px",
                position: "absolute",
                top: "-20%",
                right: "2%",
                zIndex: 1,
              }}
            >
              com
            </TypoComp>
            <TypoComp
              variant="h6"
              component="h1"
              sxObj={{
                fontWeight: "700",
                color:
                  theme.palette.mode === "light"
                    ? theme.palette.primary.main
                    : theme.palette.primary.light,
                ...mediumText,
              }}
            >
              ShopStore
            </TypoComp>
          </BoxComponent>

          <BoxComponent
            sxObj={{
              display: { xs: "flex", sm: "none" },
              alignItems: "center",
              justifyContent: "space-evenly",
              position: "relative",
              ml: 2,
            }}
          >
            {mobileSearchBarOpen ? (
              <Close onClick={toggleMobileSearchBar} />
            ) : (
              <SearchOutlinedIcon onClick={toggleMobileSearchBar} />
            )}
            <TypoComp
              variant="button"
              component="button"
              sxObj={{
                ...center,
                p: 0.4,
                ml: 2,
                borderRadius: "11px",
                bgcolor: shades.Primary[100],
                color: theme.palette.primary.dark,
                border: `1px solid ${shades.Primary[900]}`,
                "&:hover": {
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                },
              }}
              handleClick={toggleTheme}
            >
              {theme ? (
                <LightMode sx={{ fontSize: "20px" }} />
              ) : (
                <DarkMode sx={{ fontSize: "20px" }} />
              )}
            </TypoComp>

            {/* search bar */}
            {mobileSearchBarOpen && (
              <BoxComponent
                sxObj={{
                  position: "absolute",
                  top: "150%",
                  right: "330%",
                  width: "100%",
                }}
              >
                <InputComponent
                  placeHolder="Search for products, brands and more"
                  iconName={SearchOutlinedIcon}
                  inputAdornmentPosition="end"
                  styleObj={{
                    px: 2,
                    width: "300px",
                    height: { xs: "40px", sm: "48px", md: "53px" },
                    "& .MuiOutlinedInput-root": {
                      height: { xs: "40px", sm: "48px", md: "53px" },
                    },
                  }}
                />
              </BoxComponent>
            )}
          </BoxComponent>
        </GridItemComponent>

        {/* 👇 Hidden on Mobile */}
        {/* Search Bar */}
        <GridItemComponent
          sizingProp={{ ...navGridSizing, sm: 3.3, md: 4, lg: 4.5, xl: 5 }}
          sxObj={{
            ...center,
            width: "55%",
            display: { xs: "none", sm: "flex" },
          }}
        >
          <InputComponent
            placeHolder="Search for products, brands and more"
            iconName={SearchOutlinedIcon}
            inputAdornmentPosition="end"
            styleObj={{
              px: 2,
              height: { xs: "53px", sm: "48px", md: "45px" },
              "& .MuiOutlinedInput-root": {
                height: { xs: "53px", sm: "48px", md: "45px" },
              },
            }}
          />
        </GridItemComponent>

        {/* Profile */}
        <GridItemComponent
          sizingProp={{ ...navGridSizing, sm: 1.8, md: 1.5 }}
          sxObj={{
            ...spaceEvenly,
            cursor: "pointer",
            display: { xs: "none", sm: "flex" },
          }}
        >
          <Profile
            sx={{
              fontSize: "33px",
              color:
                theme.palette.mode === "light"
                  ? theme.palette.primary.main
                  : theme.palette.primary.light,
            }}
          />
          <StackComp direction="column">
            <TypoComp
              variant="body2"
              component="p"
              sxObj={{
                fontWeight: "600",
                fontSize: "13px",
                color: theme.palette.secondary.main,
              }}
            >
              Sign in
            </TypoComp>
            <TypoComp
              variant="body1"
              component="p"
              sxObj={{
                fontWeight: "700",
                fontSize: "14px",
                maxWidth: "70px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Account
            </TypoComp>
          </StackComp>
        </GridItemComponent>

        {/* Wishlist / Cart / Light Mode */}
        <GridItemComponent
          sizingProp={{ ...navGridSizing, xl: 1.5 }}
          sxObj={{
            ...center,
            cursor: "pointer",
            display: { xs: "none", sm: "flex" },
            gap: 2.5,
          }}
        >
          <BadgeComp handleClick={() => alert("Wishlist")} badgeCount={5}>
            <Wishlist
              sx={{
                fontSize: "26px",
                color:
                  theme.palette.mode === "light"
                    ? theme.palette.primary.main
                    : theme.palette.primary.light,
              }}
            />
          </BadgeComp>
          <BadgeComp handleClick={() => alert("Cart")} badgeCount={10}>
            <ShoppingCart
              sx={{
                fontSize: "26px",
                color:
                  theme.palette.mode === "light"
                    ? theme.palette.primary.main
                    : theme.palette.primary.light,
              }}
            />
          </BadgeComp>
          <TypoComp
            variant="button"
            component="button"
            sxObj={{
              ...center,
              p: 1,
              ml: { xs: 0, sm: 1 },
              borderRadius: "11px",
              bgcolor: shades.Primary[100],
              color: theme.palette.primary.dark,
              border: `1px solid ${shades.Primary[900]}`,
              "&:hover": {
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              },
            }}
            handleClick={toggleTheme}
          >
            {theme ? (
              <LightMode sx={{ fontSize: "20px" }} />
            ) : (
              <DarkMode sx={{ fontSize: "20px" }} />
            )}
          </TypoComp>
        </GridItemComponent>
      </GridContainerComponent>

      {/* -------------------- Mobile Drawer -------------------- */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <BoxComponent sxObj={{ width: 260, py: 2 }}>
          {/* Header */}
          <StackComp direction="row" sxObj={{ ...spaceBetween, px: 2, mb: 1 }}>
            <TypoComp variant="h6" component="h2" sxObj={{ fontWeight: 700 }}>
              Menu
            </TypoComp>
            <IconButton onClick={toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </StackComp>
          <Divider
            variant={"fullWidth"}
            sx={{ my: 2, bgcolor: theme.palette.secondary.main, height: "2px" }}
          />

          {/* Drawer Content */}

          {/* Profile */}
          <GridItemComponent
            sizingProp={{ ...navGridSizing, md: 1.5 }}
            sxObj={{
              ...center,
              cursor: "pointer",
            }}
          >
            <Profile
              sx={{
                fontSize: "33px",
                mr: 1,
                color: theme.palette.primary.main,
              }}
            />
            <StackComp direction="column">
              <TypoComp
                variant="body2"
                component="p"
                sxObj={{
                  fontWeight: "600",
                  fontSize: "13px",
                  color: theme.palette.secondary.main,
                }}
              >
                Sign in
              </TypoComp>
              <TypoComp
                variant="body1"
                component="p"
                sxObj={{
                  fontWeight: "700",
                  fontSize: "14px",
                  maxWidth: "70px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                Account
              </TypoComp>
            </StackComp>
          </GridItemComponent>

          <Divider
            variant={"fullWidth"}
            sx={{ my: 2, bgcolor: theme.palette.primary.main, height: "2px" }}
          />

          {/* Wishlist / Cart / Light Mode */}
          <GridItemComponent
            sizingProp={{ ...navGridSizing, xl: 1.5 }}
            sxObj={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              justifyContent: "space-evenly",
              cursor: "pointer",
            }}
          >
            <StackComp direction="row">
              <TypoComp
                variant="body1"
                component="p"
                sxObj={{
                  ...center,
                  p: 0.5,
                }}
              >
                Whishlist
              </TypoComp>
              <BadgeComp handleClick={() => alert("Wishlist")} badgeCount={5}>
                <Wishlist sx={{ fontSize: "26px", mx: 0.5 }} />
              </BadgeComp>
            </StackComp>

            <StackComp direction="row">
              <TypoComp
                variant="body1"
                component="p"
                sxObj={{
                  ...center,
                  p: 0.5,
                }}
              >
                Shopping Cart
              </TypoComp>
              <BadgeComp handleClick={() => alert("Cart")} badgeCount={10}>
                <ShoppingCart sx={{ fontSize: "26px", mx: 0.5 }} />
              </BadgeComp>
            </StackComp>
          </GridItemComponent>

          <Divider
            variant={"fullWidth"}
            sx={{ my: 2, bgcolor: theme.palette.primary.main, height: "2px" }}
          />

          {/* admin block */}
          <GridItemComponent
            sizingProp={{ ...navGridSizing, xl: 1.5 }}
            sxObj={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              justifyContent: "space-evenly",
              cursor: "pointer",
            }}
          >
            {nava.map((item, index) => (
              <BoxComponent sxObj={{ ...center, px: 8, py: 3 }}>
                <TypoComp
                  component={"header"}
                  variant="h6"
                  sxObj={{
                    ...mediumText,
                    fontWeight: 600,
                    mr: 2,
                  }}
                  key={index}
                >
                  {item.title}
                </TypoComp>
                {item.Icon && <item.Icon />}
              </BoxComponent>
            ))}
          </GridItemComponent>

          <Divider
            variant={"fullWidth"}
            sx={{ my: 2, bgcolor: theme.palette.primary.main, height: "2px" }}
          />
        </BoxComponent>
      </Drawer>
    </React.Fragment>
  );
};

export default Nav;
