import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors, FontSize } from '@/constants/theme'


interface IPropsSortChip{
    label: string,
    active: boolean,
    onPress: () => void,
}
export default function SortChip({label, active, onPress}: IPropsSortChip) {
    return (
        <View>
             <Pressable
            onPress={onPress}
            style={[styles.button, active && styles.buttonActive]}>
           
            <Text style={[styles.label, { color: active ? Colors.chip : Colors.muted }]}>{label}</Text>
        </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
       button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: Colors.chip,
    },
    buttonActive: {
        backgroundColor: Colors.muted
    },
    label: {
        fontSize: FontSize.md,
        fontWeight: '600',
    },
})