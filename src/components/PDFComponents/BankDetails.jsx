import { Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  bankDetails: {
    flexDirection: "column",
    marginBottom: "2mm",
  },
  heading: {
    fontWeight: "600",
  },
});

// Bank Details
const BANK_DETAILS = [
  "Bank Name: Canara Bank",
  "Account Name: Ashish Engineering Works",
  "Account Number: 0656201000129",
  "IFSC Code: CNRB0000656",
  "Branch: Kodavoor",
];

const BankDetails = () => {
  return (
    <View style={styles.bankDetails}>
      <Text style={styles.heading}>Bank Details</Text>
      {BANK_DETAILS.map((line, index) => (
        <Text key={index}>{line}</Text>
      ))}
    </View>
  );
};

export { BankDetails };
