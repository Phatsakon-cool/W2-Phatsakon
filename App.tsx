import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './components/Post'
import postData from './post-data.json'

export default function App() {
  return (

    
    <SafeAreaView style={{paddingHorizontal:20, gap:10 ,backgroundColor:"white"}}>
       
       <View style={{backgroundColor:"lightblue", height:80,width:"100%",paddingLeft:10, paddingTop:20,borderRadius:5 }}>
        <Text style={{fontSize:25, fontWeight:700}}>Randomgram</Text>
       </View>

      <FlatList
        data={postData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => 
          <Post
            Profile={item.Profile}
            username={item.username} 
            caption={item.caption} 
            image={item.image} 
          />}
        contentContainerStyle={{gap: 10}}
      />
    </SafeAreaView>
  );
}

