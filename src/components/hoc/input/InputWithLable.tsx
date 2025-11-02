import React from "react";
import BoxComponent from "../../box/BoxComponent";
import TypoComp from "../../typography/TypoComp";

interface WithLabelProps {
  label?: string;
  required?: boolean;
  labelStyle?: object;
}

const InputwithLabel = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  const ComponentWithLabel: React.FC<P & WithLabelProps> = ({
    label,
    required,
    labelStyle,
    ...props
  }) => {
    return (
      <BoxComponent sxObj={{ display: "flex", flexDirection: "column" }}>
        {label && (
          <TypoComp
            variant="body2"
            sxObj={{
              fontWeight: 500,
              color: "text.primary",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              ...labelStyle,
            }}
          >
            {label}
            {required && (
              <TypoComp
                component="span"
                sxObj={{ color: "error.main", fontSize: "1rem" }}
              >
                *
              </TypoComp>
            )}
          </TypoComp>
        )}
        <WrappedComponent {...(props as P)} />
      </BoxComponent>
    );
  };

  return ComponentWithLabel;
};

export default InputwithLabel;
