import React, { FC, ReactNode } from "react";
import { View, Text } from "react-native";
import { styles } from "./DetailRow.styles";

export interface DetailRowProps {
  label: string;
  value: string | ReactNode;
  showSeparator?: boolean;
}

const DetailRow: FC<DetailRowProps> = ({
  label,
  value,
  showSeparator = true,
}) => {
  return (
    <>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        {typeof value === "string" ? (
          <Text style={styles.value}>{value}</Text>
        ) : (
          value
        )}
      </View>
      {showSeparator && <View style={styles.separator} />}
    </>
  );
};

export default DetailRow;

