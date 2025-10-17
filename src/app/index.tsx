import logo from "@/src/assets/images/logo.png";
import { Button } from "@/src/components/ui/button";
import { Filter } from "@/src/components/ui/filter";
import { Input } from "@/src/components/ui/input";
import { FilterStatus } from "@/src/types/filter-status";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ItemList } from "../components/item-list";
import { itemsStorage, type ItemsStorageProps } from "../storage/itemsStorage";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

export default function Home() {
    const [filter, setFilter] = useState<FilterStatus | null>(null);
    const [description, setDescription] = useState("");
    const [items, setItems] = useState<ItemsStorageProps[]>([]);

    async function handleSetFilter(status: FilterStatus) {
        if (status === filter) {
            setFilter(null);
            await getItems()
            return;
        }

        setFilter(status);
        await handleFilter(status);
    }

    async function handleAddItems(description: string) {
        if (!description.trim()) return;

        try {
            const newItem = {
                id: Date.now(),
                description: description.trim(),
                status: FilterStatus.PENDING,
            };

            await itemsStorage.save(newItem);
            await getItems();
            setDescription("");
        } catch (error) {
            console.error("Error adding item:", error);
        }
    }

    async function handleRemoveItem(id: number) {
        try {
            await itemsStorage.remove(id);
            await getItems();
        } catch (error) {
            console.error("Error removing item:", error);
        }
    }

    async function handleStatus(id: number) {
        try {
            const item = items.find((i) => i.id === id);
            if (!item) return;

            const newStatus =
                item.status === FilterStatus.DONE
                    ? FilterStatus.PENDING
                    : FilterStatus.DONE;

            await itemsStorage.update(id, { status: newStatus });
            await getItems();
        } catch (error) {
            console.error("Error updating status:", error);
        }
    }

    async function handleClear() {
        try {
            await itemsStorage.clear();
            setItems([]);
        } catch (error) {
            console.error("Error clearing items:", error);
        }
    }

    async function getItems() {
        try {
            const items = await itemsStorage.get();
            setItems(items || []);
        } catch (error) {
            console.error("Error getting items:", error);
            setItems([]);
        }
    }

    async function handleFilter(filter: FilterStatus | null) {
        if (filter === null) return;

        try {
            const items = await itemsStorage.getByStatus(filter);
            setItems(items);
        } catch (error) {
            console.error("Error getting items by status: " + error);
            setItems([]);
        }
    }

    useEffect(() => {
        getItems();
    }, []);

    return (
        <View style={styles.container}>
            <Image source={logo} style={styles.logo} />
            <View style={styles.form}>
                <Input
                    placeholder="O que você precisa comprar?"
                    value={description}
                    onChangeText={setDescription}
                />

                <Button onPress={() => handleAddItems(description)}>
                    Adicionar
                </Button>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    {FILTER_STATUS.map((status, index) => (
                        <Filter
                            key={index}
                            status={status}
                            isActive={status === filter}
                            onPress={async () => await handleSetFilter(status)}
                        />
                    ))}

                    <TouchableOpacity
                        style={styles.clearButton}
                        onPress={handleClear}
                    >
                        <Text style={styles.clearText}>Limpar</Text>
                    </TouchableOpacity>
                </View>

                <ItemList
                    items={items}
                    handleRemoveItem={handleRemoveItem}
                    handleStatus={handleStatus}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#D0D2D8",
        paddingTop: 62,
    },
    logo: {
        height: 34,
        width: 134,
    },
    form: {
        width: "100%",
        paddingHorizontal: 16,
        gap: 7,
        marginTop: 42,
    },
    content: {
        flex: 1,
        width: "100%",
        backgroundColor: "#FFF",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingTop: 32,
        marginTop: 24,
        gap: 16,
    },
    header: {
        width: "100%",
        flexDirection: "row",
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#E4E6EC",
        paddingBottom: 12,
    },
    clearButton: {
        marginLeft: "auto",
    },
    clearText: {
        fontSize: 12,
        color: "#828282",
        fontWeight: 600,
    },
});
