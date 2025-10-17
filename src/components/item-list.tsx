import { FlatList, StyleSheet, Text, View } from "react-native";
import { ItemsStorageProps } from "../storage/itemsStorage";
import { Item } from "./ui/item";

type ItemListProps = {
    items: ItemsStorageProps[];
    handleRemoveItem: (id: number) => void;
    handleStatus: (id: number) => void;
};

export function ItemList({
    items,
    handleRemoveItem,
    handleStatus,
}: ItemListProps) {
    return (
        <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={(v) => (
                <Item
                    status={v.item.status}
                    description={v.item.description}
                    handleRemove={() => handleRemoveItem(v.item.id)}
                    handleStatus={() => handleStatus(v.item.id)}
                />
            )}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => (
                <Text style={styles.emptyState}>Nenhum item encontrado</Text>
            )}
        />
    );
}

const styles = StyleSheet.create({
    separator: {
        height: 1,
        width: "100%",
        backgroundColor: "#EEF0F5",
        marginVertical: 16,
    },
    listContent: {
        paddingTop: 24,
        paddingBottom: 62,
    },
    emptyState: {
        fontSize: 14,
        color: "#808080",
        textAlign: "center",
    },
});
