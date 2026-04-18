import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import {
    Appbar,
    Text,
    Avatar,
    TextInput,
    Card,
    Checkbox,
    Chip,
    RadioButton,
    Portal,
    Dialog,
    Menu,
    FAB,
    Searchbar,
    HelperText,
    Snackbar,
    Button,
} from "react-native-paper";

export default function Paper() {

const [emri, setEmri] = useState("");
const [fjalekalimi, setFjalekalimi] = useState("");
const [email, setEmail] = useState("");
const [checked, setChecked] = useState(false);
const [kursi, setKursi] = useState("react-native");
const [dialogVisible, setDialogVisible] = useState(false);
const [Menuvisible, setMenuVisible] = useState(false);
const [snackbarVisible, setSnackbarVisible] = useState(false);
const [kerko,setKerko] = useState("")
    const kaGabim = emri.length > 0 && emri.length < 3;

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Content title="React Native Paper" />
                <Appbar.Action icon="magnify" onPress={() => alert("Search")} />
                <Appbar.Action icon="dots-vertical" onPress={() => alert("More")} />
            </Appbar.Header>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text variant="bodyMedium" style={styles.title}>
                    Mir se vini ne React
                </Text>

                <Text variant="titleMedium" style={styles.paragraph}>
                    Ketu kemi disa komponente qe perdoren shpesh
                </Text>

                <Text variant="titleMedium" style={styles.sectionTitle}>
                    Avatar
                </Text>

                <View style={styles.row}>
                    <Avatar.Icon size={70} icon="account-arrow-up" />
                    <Avatar.Text size={50} label="FP" style={styles.avatarText} />
                    
                </View>
                <Button mode="text" onPress={() => alert("Text Button")}>
                    Text Button
                </Button>

                <Button mode="outlined"
                onPress={() => alert("Outlined Button")}
                style={styles.spaceTop}>
                    Outlined Button

                </Button>

                <Button 
                mode="contained"
                icon="camera"
                onPress={() => alert("Contained Button")}
                styles={styles.spaceTop}
                >
                    Contained Button
                </Button>
                


                 <Button 
                mode="elevated"
                icon="account"
                onPress={() => alert("elevated / box shawoded Button")}
                styles={styles.spaceTop}
                >
                    elvetaed / box Button
                </Button>
                <Text  variant="titleMedium" style={styles.sectionTitle}>
                    TextInput
                </Text>

                <TextInput
                label="Emri"
                mode="outlined"
                value={emri}
                onChangeText={setEmri}
                placeholder="Shkruaj emrin"
                style={styles.Input}/>

              <HelperText type="info" visible={kaGabim}>
                EmrI  te kete te pakten 3 shkrojna
              </HelperText>
              <TextInput
              label="Fjalekalimi"
              mode="outlined"
              value={fjalekalimi}
              onChangeText={setFjalekalimi}
              secureTextEntry
              left={<TextInput.Icon icon="lock"/>}
              style={styles.Input}/>

 <Text  variant="titleMedium" style={styles.sectionTitle}>
                    Searchbar
                </Text>

                <Searchbar
                placeholder="Kerko..."
                value={kerko}
                onChangeText={setKerko}
                style={styles.Input}/>



 <Text  variant="titleMedium" style={styles.sectionTitle}>
                    Card
                </Text>

                <Card style={styles.card}>
                    <Card.Title title="Kursi i programimint" subtitle="React Native"/>
                    

                    <Card.Content>
                        <Text variant="bodyMedium">
                            KY eshte nje shembull i carsd react naitive paper.
                        </Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button onPress={() => alert("Lexo ma shum")}>
                            Lexo ma shum
                        </Button>

                        <Button mode="contained" onPress={() => setSnackbarVisible(true)}>
                            Regjistrohu
                        </Button>
                    </Card.Actions>

                </Card>
 
 <Text  variant="titleMedium" style={styles.sectionTitle}>
                    Checkbox
                </Text>


                <View style={{ flexDirection:"row", alignItems :"center", marginTop:10}}>


                    <Checkbox
                    status={checked ? "checked" : "unchecked"}
                    color="blue" />
                    <Text>Pranoj kushtet</Text>
                    </View>
                    
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
        padding: 16,
        paddingBottom: 100,
    },
    title: {
        marginBottom: 10,
        color: "black"
    },
    paragraph: {
        marginBottom: 20,
        color: "black"
    },
    sectionTitle: {
        marginTop: 20,
        marginBottom: 10,
        fontWeight: "bold",
        color:"black"
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    rowWrap: {
        flexDirection:"row",
        flexWrap:"wrap",
        marginTop: 10 ,
    },
    avatarText:{
        marginLeft:20
    },
    spaceTop:{
        marginTop:20

    },
    Input:{
        marginBottom: 10,
    },
    card:{
        marginTop:10
    }
});
