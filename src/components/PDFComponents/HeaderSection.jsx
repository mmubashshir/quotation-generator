import { Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  headerSection: {
    flex: 1,
    flexDirection: "column",
  },
  quotationAndDate: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateOfIssue: {
    fontSize: 11,
    paddingRight: "5mm",
  },
  heading: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  w50: {
    width: "50%",
  },
  w100: {
    width: "100%",
  },
  mt10: {
    marginTop: "10px",
  },
  mb10: {
    marginBottom: "10px",
  },
  px40: {
    paddingHorizontal: "40px",
  },
  pl50: {
    paddingHorizontal: "50px",
  },
  flex: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "nowrap",
  },
  centerText: {
    textAlign: "center",
  },
  rightText: {
    textAlign: "right",
  },
  absolute: {
    position: "absolute",
  },
  top48: {
    top: "45mm",
  },
  top55: {
    top: "55mm",
  },
  bold: {
    fontWeight: "600",
  },
});

const preserveIndentation = (text) =>
  text
    .replace(/\t/g, "    ")
    .split("\n")
    .map((line) =>
      line.replace(/^ +/, (spaces) => "\u00A0".repeat(spaces.length))
    )
    .join("\n");

const HeaderSection = ({ name, subject, date }) => {
  return (
    <>
      <View style={[styles.flex, styles.absolute, styles.top48]}>
        <View style={styles.w100}>
          <Text style={[styles.centerText, styles.heading]}>Quotation</Text>
        </View>
      </View>
      <View style={[styles.flex, styles.px40, styles.absolute, styles.top55]}>
        <View style={styles.w100}>
          <Text style={[styles.rightText, styles.dateOfIssue]}>{date}</Text>
        </View>
      </View>

      <View style={[styles.flex, styles.pl50, styles.mb10]}>
        <Text>
          {preserveIndentation(
            "To,\n" +
              name
                .split("\n")
                .map((line) => "\t" + line)
                .join("\n")
          )}
        </Text>
      </View>
      {subject?.trim() ? (
        <View style={[styles.flex, styles.pl50, styles.mb10]}>
          <Text>
            <Text style={styles.bold}>Subject: </Text>
            {subject}
          </Text>
        </View>
      ) : null}
    </>
  );
};

export { HeaderSection };
