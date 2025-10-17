import { FilterStatus } from "@/src/types/filter-status";
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { StatusIcon } from "./status-icon";

type FilterProps = TouchableOpacityProps & {
    status: FilterStatus
    isActive: boolean
}

export function Filter({ status, isActive, ...rest }: FilterProps) {
    return (
        <TouchableOpacity style={[styles.container, { opacity: isActive ? 1 : 0.5 }]} {...rest}>
            <StatusIcon status={status} />
            
            <Text style={styles.title}>
                { status === FilterStatus.DONE ? "Comprados" : "Pendentes" }
            </Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center'
    },
    title: {
        fontSize: 12,
        fontWeight: 600,
    },
})
