import { View, Text, Image, TouchableOpacity } from 'react-native'
import { FontAwesome6 } from '@expo/vector-icons'
import { useState } from "react"

type PostProps = {
    Profile : string,
    username : string,
    caption : string,
    image? : string
}

export default function Post({username, caption, image, Profile}:PostProps){

const [like, setLike] = useState(0)

  return(
      
      <View style={{backgroundColor:"lightblue", padding:15, borderRadius:8 , marginBottom:30}}>
        <View style={{flexDirection:'row'}}>
          {
           <Image source={{uri : Profile}} style={{width:40, height:40, borderRadius:20}}/>
          }
          <Text style={{fontSize:18, fontWeight: "600", marginLeft:10, marginTop:5}}>{username}</Text> 
        </View>
          <Text style={{margin:10, marginLeft:0}}>{caption}</Text>
          {
              image && <Image source={{uri: image}} style={{width:"100%", height:200}} />
          }
          
          <View style={{flexDirection:'row', gap:15, marginTop:10}}>
            <TouchableOpacity onPress={() => setLike(like + 1)}>
                <FontAwesome6 name="heart" size={20}  />
            </TouchableOpacity>

            <Text>{like}</Text>

            <TouchableOpacity>
              <FontAwesome6 name="comment" size={20}  />
            </TouchableOpacity>

            <TouchableOpacity>
              <FontAwesome6 name="paper-plane" size={20}  />
            </TouchableOpacity>
          </View>
      </View>
  )
}