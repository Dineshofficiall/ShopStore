import React from "react";
import GridContainerComponent from "../../../components/grid/GridContainerComponent";
import GridItemComponent from "../../../components/grid/GridItemComponent";
import BoxComponent from "../../../components/box/BoxComponent";
import AvatarComponent from "../../../components/avatar/AvatarComponent";
import TypoComp from "../../../components/typography/TypoComp";
import { useTheme } from "@mui/material";
import { mediumText, overFlowText } from "../../../styles/reuseableFontSize";

const Users: React.FC = () => {
  const theme = useTheme();
  return (
    <>
      <TypoComp
        component={"main"}
        variant="h6"
        sxObj={{ fontWeight: 600, ...mediumText, fontSize: { lg: 25 }, mb: 3 }}
      >
        Users
      </TypoComp>
      <GridContainerComponent
        sxObj={{
          gap: 5,
          display: "flex",
          justifyContent: { xs: "space-evenly", lg: "flex-start" },
          alignItems: "center",
        }}
      >
        {Array(50)
          .fill(null)
          .map((_, i) => (
            <GridItemComponent
              // sizingProp={{xs: 12, sm: 6, md: 4, lg: 3, xl: 1.25}}
              sxObj={{
                p: 3,
                borderRadius: 4,
                bgcolor: theme.palette.background.default,
                boxShadow: `0px 0px 20px ${
                  theme.palette.mode === "light" ? "#00000076" : "#4d494976"
                }`,
              }}
            >
              <BoxComponent sxObj={{ p: 1, mb: 2 }}>
                <AvatarComponent
                  alt={""}
                  src={""}
                  styleObj={{ height: 115, width: 120 }}
                />
              </BoxComponent>
              <TypoComp
                variant="h6"
                component={"h1"}
                sxObj={{ textAlign: "center", width: 130, ...overFlowText }}
              >
                3433eefffaadfdfdfdfd
              </TypoComp>
              <TypoComp
                variant="body1"
                component={"h2"}
                sxObj={{ textAlign: "center", width: 130, ...overFlowText }}
              >
                3433eefff
              </TypoComp>
            </GridItemComponent>
          ))}
      </GridContainerComponent>
    </>
  );
};

export default Users;
