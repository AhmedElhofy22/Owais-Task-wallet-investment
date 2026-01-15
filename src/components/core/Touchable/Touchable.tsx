import React, { FC } from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

const Touchable: FC<TouchableOpacityProps> = ({ children, ...props }) => {
  return (
    <TouchableOpacity activeOpacity={0.7} {...props}>
      {children}
    </TouchableOpacity>
  );
};

export default Touchable;
