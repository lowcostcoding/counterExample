import { Text, Pressable, StyleSheet, TouchableOpacity,View } from 'react-native';
interface Props {
  label: string;

  position?: 'left' | 'right';

  // Methods
  onPress?: () => void;
  onLongPress?: () => void;
}
export default function FAB({
    label,
    onPress,onLongPress,
    position='right'
    }:Props){

    return(
        <Pressable style={[styles.floatinButton,
             position=='right' ? styles.positionRight:styles.positionLeft,
        ]}
           
        
        onPress={onPress}
        onLongPress={onLongPress}
      >
        <Text style={{color:'white',fontSize:20}}>+1</Text>
      </Pressable>
    )


}
const styles = StyleSheet.create({

  floatinButton:{
    position:'absolute',
    bottom: 20,
   
    backgroundColor:'#7C4DFF',
    padding:20,
    borderRadius:15,
    shadowOpacity:0.3,
    elevation:3
  },
    positionRight: {
    right: 20,
  },
  positionLeft: {
    left: 20,
  },
});