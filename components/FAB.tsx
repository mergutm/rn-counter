import { Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

interface FABProps {
    label: string;
    position?: 'bottom-left' | 'bottom-right';

    onPress?: () => void;
    onLongPress?: () => void;
}



// rnf - react native functional component
export default function FAB({ label, onPress, onLongPress, position = 'bottom-right' }: FABProps) {
    return (<Pressable
        style={({ pressed }) => [
            styles.floatingButton,
            position === 'bottom-right'
                ? styles.positionBottomRight : position === 'bottom-left'
                    ? styles.positionBottomLeft : null,
            pressed ? { opacity: 0.95, backgroundColor: '#338f' } : { opacity: 1, backgroundColor: '#833' }
        ]

        }
        onPress={onPress}
        onLongPress={onLongPress}
    >
        <Text style={styles.textButton}>
            {label}
        </Text>
    </Pressable>
    );
}



const styles = StyleSheet.create({
    floatingButton: {
        width: 50,
        height: 50,
        marginVertical: 10,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
    },

    textButton: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },

    positionBottomRight: {
        right: 2,
    },

    positionBottomLeft: {
        left: 2,
    },
});