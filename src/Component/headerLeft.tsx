import { TouchableOpacity, Image } from "react-native"
import { goBack } from "../Nabigation/Navigation"

const HeaderLeft = () => {
    return (
        <TouchableOpacity onPress={() => goBack()}>
            <Image source={require("../../assets/Images/back_arrow.png")}
                style={{ width: 20, height: 20, tintColor: "red", marginHorizontal: 15 }} />
        </TouchableOpacity>
    )
}

export default HeaderLeft