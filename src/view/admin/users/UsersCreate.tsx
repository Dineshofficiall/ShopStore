import React from "react";
import StackComp from "../../../components/stack/StackComp";
import BoxComponent from "../../../components/box/BoxComponent";
import AvatarComponent from "../../../components/avatar/AvatarComponent";
import AvatarLightImg from "../../../assets/avatar/lightProfile.png";
import AvatarDarkImg from "../../../assets/avatar/lightProfile.png";
import { Divider, useTheme } from "@mui/material";
import { ButtonComp } from "../../../components/button/ButtonComp";
import { Camera } from "../../../constant/Icon";
import {
  flexEnd,
  flexStart,
  spaceEvenly,
} from "../../../styles/ReuseableStyles";
import GridContainerComponent from "../../../components/grid/GridContainerComponent";
import GridItemComponent from "../../../components/grid/GridItemComponent";
import TypoComp from "../../../components/typography/TypoComp";
import LabeledInputComponent from "../../../components/hoc/input/LabeledInputComponent";
import { mediumText } from "../../../styles/reuseableFontSize";
import DropDownCell from "../../../components/dropDown/DropDownCell";

const UsersCreate: React.FC = () => {
  const theme = useTheme();
  const obj = [
    {
      userName: "",
      email: "",
      phoneNumber: "",
      role: "",
      address: [],
    },
  ];
  return (
    <GridContainerComponent sxObj={{ ...spaceEvenly }}>
      <GridItemComponent
        sxObj={{ ...flexStart, flexDirection: "column", gap: 4, pt: { xs: 5 } }}
      >
        <AvatarComponent
          alt={"profile"}
          src={theme.palette.mode === "light" ? AvatarLightImg : AvatarDarkImg}
          styleObj={{
            height: { xs: 230, sm: 280 },
            width: "100%",
            boxShadow: "1px 4px 45px 1px rgba(0, 0, 0, 0.209)",
          }}
        />
        <ButtonComp
          variant="contained"
          startIcon={<Camera />}
          sxObj={{
            borderRadius: 22,
            "&.MuiButton-contained": {
              background:
                "linear-gradient(90deg, hsla(205, 46%, 10%, 1) 0%, hsla(191, 28%, 23%, 1) 50%, hsla(207, 41%, 27%, 1) 100%);",
              color: "#fff",
              "&:hover": {
                color: "#fff",
                backgroundColor: theme.palette.action.hover,
              },
            },
          }}
        >
          Upload Photo
        </ButtonComp>
      </GridItemComponent>

      <GridItemComponent sxObj={{ my: { xs: 5, sm: 3, md: 0 } }}>
        {/* title 1 */}
        <BoxComponent sxObj={{ flexDirection: "column" }}>
          <TypoComp
            component={"main"}
            variant="h4"
            sxObj={{
              fontSize: { xs: "2.4rem", sm: "3rem" },
              fontWeight: 600,
              my: 3,
            }}
          >
            User Profile
          </TypoComp>
          <TypoComp
            component={"main"}
            variant="h4"
            sxObj={{
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
              fontWeight: 600,
              mt: 3,
              mb: 1,
            }}
          >
            Personal Information
          </TypoComp>
          <Divider
            variant={"fullWidth"}
            sx={{
              bgcolor: theme.palette.secondary.main,
              height: "2px",
              width: "100%",
            }}
          />
        </BoxComponent>

        <GridContainerComponent
          sxObj={{ ...spaceEvenly, gap: { xs: 4, sm: 3, md: 5 }, my: 5 }}
        >
          <GridItemComponent sizingProp={{ xs: 12, sm: 5.4 }}>
            <LabeledInputComponent
              label="Name"
              labelStyle={{
                ...mediumText,
                fontSize: { xl: 18 },
                color: theme.palette.grey[600],
                fontWeight: 600,
              }}
              required
            />
          </GridItemComponent>
          <GridItemComponent sizingProp={{ xs: 12, sm: 5.4 }}>
            <LabeledInputComponent
              label="Email"
              labelStyle={{
                ...mediumText,
                fontSize: { xl: 18 },
                color: theme.palette.grey[600],
                fontWeight: 600,
              }}
              required
            />
          </GridItemComponent>
          <GridItemComponent sizingProp={{ xs: 12, sm: 5.4 }}>
            <LabeledInputComponent
              label="Phone Number"
              labelStyle={{
                ...mediumText,
                fontSize: { xl: 18 },
                color: theme.palette.grey[600],
                fontWeight: 600,
              }}
              required
            />
          </GridItemComponent>
          <GridItemComponent sizingProp={{ xs: 12, sm: 5.4 }}>
            <LabeledInputComponent
              label="Address"
              labelStyle={{
                ...mediumText,
                fontSize: { xl: 18 },
                color: theme.palette.grey[600],
                fontWeight: 600,
              }}
              required
            />
          </GridItemComponent>
        </GridContainerComponent>

        {/* title 2 */}
        <BoxComponent>
          <TypoComp
            component={"main"}
            variant="h4"
            sxObj={{
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
              fontWeight: 600,
              mt: 3,
              mb: 1,
            }}
          >
            System Access
          </TypoComp>
          <Divider
            variant={"fullWidth"}
            sx={{
              bgcolor: theme.palette.secondary.main,
              height: "2px",
              width: "100%",
            }}
          />
        </BoxComponent>

        <StackComp direction="row" sxObj={{ gap: 3, py: { xs: 3, md: 0 } }}>
          <TypoComp
            component={"main"}
            variant="h4"
            sxObj={{
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
              fontWeight: 600,
              mt: 1.5,
            }}
          >
            Role:
          </TypoComp>
          <DropDownCell
            options={["Admin", "User"]}
            value="User"
            sxObj={{
              maxWidth: 300,
              width: 180,
              borderRadius: 10,
              bgcolor: theme.palette.background.paper,
            }}
          />
        </StackComp>

        {/* button */}
        <BoxComponent sxObj={{ my: { xs: 3, md: 5 }, ...flexEnd }}>
          <StackComp direction="row" sxObj={{ width: 400, gap: 2, ...flexEnd }}>
            <ButtonComp
              sxObj={{
                borderRadius: 22,
                "&.MuiButton-contained": {
                  background:
                    "linear-gradient(90deg, hsla(205, 46%, 10%, 1) 0%, hsla(191, 28%, 23%, 1) 50%, hsla(207, 41%, 27%, 1) 100%);",
                  color: "#fff",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: theme.palette.action.hover,
                  },
                },
              }}
            >
              Save Changes
            </ButtonComp>
            <ButtonComp
              sxObj={{
                borderRadius: 22,
                "&.MuiButton-contained": {
                  boxShadow: "0px 1px 4px 10px solid black",
                  backgroundColor: "#FFFFFF",
                  color: "#000000",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: theme.palette.error.dark,
                  },
                },
              }}
            >
              Cancel
            </ButtonComp>
          </StackComp>
        </BoxComponent>
      </GridItemComponent>
    </GridContainerComponent>
  );
};

export default UsersCreate;
