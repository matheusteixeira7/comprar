import { StyleSheet, TextInput, TextInputProps } from "react-native";

type InputProps = TextInputProps & {

}

export function Input({...rest }: InputProps) {
    return (
        <TextInput style={styles.container} {...rest} />
    )
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
        height: 48,
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#CBC5CB'
    },
})