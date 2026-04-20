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
 
    <Text variant="titleMedium" style={styles.sectionTitle}>
        Checkbox
      </Text>

      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
        <Checkbox
          status={checked ? "checked" : "unchecked"}
          onPress={() => setChecked(!checked)}
          color="blue"
        />
        <Text>Pranoj kushtet</Text>
        </View>
                    

               

        <Text variant="titleMedium" style={styles.sectionTitle}>
        Zgjedh kursin
        </Text>

        <RadioButton.Group
        onValueChange={(value) => setKursi(value)}
        value={kursi}
        >
        <RadioButton.Item label="React Native" value="react-native" />
        <RadioButton.Item label="PHP" value="php" />
        <RadioButton.Item label="Python" value="python" />
        </RadioButton.Group>


            <Text variant="titleMedium" style={styles.sectionTitle}>
                Chips
        </Text>
        <View style={styles.rowWrap}>
            <Chip style={styles.chip} >JavaScript</Chip>
            <Chip style={styles.chip} >Java</Chip>
            <Chip style={styles.chip} >Python</Chip>
            <Chip style={styles.chip} >java</Chip>
            <Chip style={styles.chip} >C</Chip>
          
        </View>
  <Text variant="titleMedium" style={styles.sectionTitle}>
                Menu
        </Text>

        <Menu style={styles.Menu}
        visible={Menuvisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
            <Button mode="outlined" onPress={() => setMenuVisible(true)}>
            Hap menun
            </Button>
        }


        >
            <Menu.Item style={styles.Menu} onPress={() => SetMenuVisible(false)} title="Profili" />
            <Menu.Item  style={styles.Menu} onPress={() => SetMenuVisible(false)} title="Settings" />
            <Menu.Item style={styles.Menu} onPress={() => SetMenuVisible(false)} title="Dil" />
        </Menu>

        <Text variant="titleMedium" style={styles.sectionTitle}>
            Dialog
        </Text>
        <Button mode="contained" onPress={() => setDialogVisible(true)}>
            Hap dialogun
        </Button>



            </ScrollView>
            <Snackbar
            visible={snackbarVisible}
            onDismiss={() => setSnackbarVisible(false)}
            duration={3000}
            action={{
                label:"Mbyll",
                icon:"close",
                onPress: () => setSnackbarVisible(false),
            
            }}
            >
                Regjistrimi u krye me sukses!
            </Snackbar>



                <Portal>
                    <Dialog
                    visible={dialogVisible}
                    onDismiss={() => setDialogVisible(false)}
                    >
                        <Dialog.Title>Konfirmimi</Dialog.Title>
                        <Dialog.Content>
                            <Text>A desheironi ta mbyllni kete dialog ?</Text>
                        </Dialog.Content>
                        <Dialog.Actions>
                            <Button onPress={() => setDialogVisible(true)}>Jo</Button>
                            <Button onPress={() => setDialogVisible(false)}>Po</Button>
                        </Dialog.Actions>
                    </Dialog>
                </Portal>

                <FAB
                icon="plus"
                style={styles.fab}
                onPress={() => setDialogVisible(true)}


                
                />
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
    },
    chip :{
        marginRight:8,
        marginBottom:8,
    },
    Menu:{
        width:"50%",
    padding: 10,},
    fab:{
        position:"absolute",
        right:16,
        bottom:16,
    }
    
});
