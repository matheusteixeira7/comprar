import { FilterStatus } from "@/src/types/filter-status";
import { Trash2 } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusIcon } from "./status-icon";

type ItemProps = {
    status: FilterStatus;
    description: string;
    handleStatus: () => void;
    handleRemove: () => void;
};

export function Item({
    status,
    description,
    handleStatus,
    handleRemove,
}: ItemProps) {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={handleStatus}>
                <StatusIcon status={status} />
            </TouchableOpacity>

            <Text style={styles.description}>{description}</Text>

            <TouchableOpacity onPress={handleRemove}>
                <Trash2 size={18} color="#828282" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },
    description: {
        flex: 1,
        fontSize: 14,
        fontWeight: 600,
    },
});
