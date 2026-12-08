import { Text, View, StyleSheet, ScrollView, ActivityIndicator, Modal, Pressable, TextInput, Keyboard, KeyboardAvoidingView, Alert, NativeSyntheticEvent, NativeScrollEvent, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useFonts, IBMPlexSans_400Regular, IBMPlexSans_700Bold } from '@expo-google-fonts/ibm-plex-sans';

import DataManager from "@/data-manager";
import { useState } from "react";
import { Ionicons } from '@expo/vector-icons';


export default function Index() {
  const [helpWidgetShown, setHelpWidgetShown] = useState(false);
  const [fontsLoaded] = useFonts({
    IBMPlexSans_400Regular,
    IBMPlexSans_700Bold,
  });

  const taskInstructions = [{taskName: "Create a goal", instructions: 
    "1. Login in to the application." + 
    "\n2. Go to the savings planner page." +
    "\n3. Click on the 'Create a Goal' button." +
    "\n4. Input the details of the goal." +
    "\n5. Click on the 'Create' button to save the goal." +
    "\n6. Verify that the new goal has been created."},
    {taskName: "Lower budget of a declining spending category", instructions:
    "1. Login in to the application." +
    "\n2. click on the 'Expenses' tab." +
    "\n3. Select the current month from the month dropdown." +
    "\n4. Identify a spending category whose amount has been decreasing over the past few months." +
    "\n5. Click on the 'Budgets' tab." +
    "\n6. Edit the budget corresponding to the identified spending category." +
    "\n7. Verify the budget has been updated."},
    {taskName: "Identify a spending category without a matching budget, create a budget for it, and set a threshold notification for it", instructions:
    "1. Login in to the application." +
    "\n2. Go to the 'Expense' tab." +
    "\n3. Select the current month from the month dropdown." +
    "\n4. In the 'Spending breakdown' subsection, identify a spending category with a 'Not budgeted' label." +
    "\n5. Note the name and total expenditure for the identified category." +
    "\n6. Click on the 'Budgets' tab." + 
    "\n7. Click 'Create a Budget' and create a new budget with the same name and a higher amount than the identified category's." +
    "\n8. Select the identified spending category from the dropdown in the 'Link Spending Category' pop-up." +
    "\n9. Click 'Yes' in the 'Set Notification' pop-up, and set an amount for the threshold notification." +
    "\n10. Verify the new budget was created."
  }]

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" />;
  }

  const logout = async () => {
    router.replace("/");
  }

  const closeModal = () => {
    // close modals and reset variables
    setHelpWidgetShown(false);
  }

  return (
    <View style={styles.page}>
      <Pressable style={styles.helpButton} onPress={() => setHelpWidgetShown(true)}>
        <Ionicons name="help-outline" color="white" size={20} />
      </Pressable>
      <Text style={styles.pageTitle}>Profile</Text>
      <View style={styles.form}>
        <Text style={styles.formLabel}>Username</Text>
        <TextInput style={styles.formField} editable={false} value={"TestUser"}/>
        <Text style={styles.formLabel}>First Name</Text>
        <TextInput style={styles.formField} editable={false} value={"Test"}/>
        <Text style={styles.formLabel}>Last Name</Text>
        <TextInput style={styles.formField} editable={false} value={"User"}/>
        <Text style={styles.formLabel}>Email</Text>
        <TextInput style={styles.formField} editable={false} value={"budgetmatchtestuser@gmail.com"}/>
        <Pressable style={styles.formButton} onPress={logout}>
          <Text style={[styles.formLabel, styles.formButtonText]}>Log Out</Text>
        </Pressable>
      </View>
      {/* Help Widget */}
      <Modal
        visible={helpWidgetShown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setHelpWidgetShown(false)}
      >
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          <View style={styles.modalOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={Keyboard.dismiss}
            />
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle1}>Help</Text>

                <Pressable
                  onPress={closeModal}
                  style={styles.closeButton}
                  hitSlop={10}
                >
                  <Text style={styles.closeButtonText}>x</Text>
                </Pressable>
              </View>
              <View style={styles.helpWidgetPanel}>
                <ScrollView style={styles.helpScrollPanel} contentContainerStyle={{gap: 15}}>
                  {taskInstructions.map(instruction => (
                    <View key={instruction.taskName} style={styles.instruction}>
                      <Text style={styles.taskName}>{instruction.taskName}</Text>
                      <Text style={styles.taskInstructionMessage}>{instruction.instructions}</Text>
                    </View>
                  ))}
                </ScrollView>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: '#25292e'
  },
  pageTitle: {
    width: "80%",
    padding: 20,
    textAlign: "center",
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'IBMPlexSans_700Bold',
    marginBottom: 30,
    color: 'white'
  },
  helpButton: {
    backgroundColor: '#038DFA',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 30,
    borderColor: 'black',
    position: 'absolute',
    top: 50,
    left: 50
  },
  instruction: {
    borderColor: 'black',
    borderWidth: 3,
    borderRadius: 10,
    backgroundColor: 'white',
    padding: 10,
  },
  helpWidgetPanel: {
    flexDirection: 'column',
    width: '100%',
    height: 470,
    padding: 15,
    backgroundColor: '#043574',
    borderRadius: 10,
  },
  helpScrollPanel: {
    flex: 1,
    backgroundColor: '#043574',
    borderRadius: 10
  },
  taskName: {
    color: 'black',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'IBMPlexSans_600Bold',
    marginBottom: 10
  },
  taskInstructionMessage: {
    color: 'black',
    fontSize: 15,
    fontFamily: 'IBMPlexSans_400Regular'
  },
    // Modal styling
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 16,
    alignItems: 'flex-start',
    gap: 16,
  },
  modalTitle1: {
    width: '70%',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalTitle2: {
    width: '70%',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    width: '100%'
  },
  closeButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  closeButtonText: {
    fontSize: 30,
    color: '#666',
    lineHeight: 32,
  },
  image: {
    width: "30%",
    height: "30%",
    marginBottom: 0
  },
  form: {
    width: "80%",
    gap: 16
  },
  formLabel: {
    fontSize: 16,
    color: 'white'
  },
  formField: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: 'white'
  },
  errorText: {
    textAlign: "center",
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
  },
  formButton: {
    width: "30%",
    alignSelf: "center",
    alignItems: "center",
    marginTop: 10,
    color: 'white',
    backgroundColor: 'red',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  formButtonText: {
    color: "white"
  }
});