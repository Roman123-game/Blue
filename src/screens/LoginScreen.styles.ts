import { StyleSheet } from "react-native";
import { ThemeColors } from "../theme";

export default (c: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: c.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    alignItems: "center",
    marginBottom: 30,
  },

  // logoEmoji: {
  //   fontSize: 64,
  //   marginBottom: 10,
  // },

  logoSubText: {
    color: c.textPrimary,
    fontSize: 28,
    fontWeight: "700",
  },

  logoDescription: {
    maxWidth: 320,
    marginTop: 6,
    color: c.textSecondary,
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
  },

  permissionMessage: {
    width: "90%",
    maxWidth: 400,
    marginBottom: 24,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 14,
    backgroundColor: c.surface,
    borderWidth: 1,
    borderColor: c.surfaceBorder,
  },

  permissionMessageText: {
    color: c.textPrimary,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },

  enterButton: {
    width: "90%",
    maxWidth: 400,
    minHeight: 40,
    height: 54,
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: c.accent,
    alignItems: "center",
    justifyContent: "center",
  },

  // googleButton: {
  //   width: "90%",
  //   maxWidth: 400,
  //   minHeight: 40,
  //   height: 54,
  //   borderRadius: 8,
  //   backgroundColor: c.surface,
  //   borderWidth: 1,
  //   borderColor: c.surfaceBorder,
  //   flexDirection: "row",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   gap: 12,
  // },

  buttonDisabled: {
    opacity: 0.6,
  },

  // googleIcon: {
  //   color: "#4285f4",
  //   fontSize: 20,
  //   fontWeight: "700",
  // },

  // googleButtonText: {
  //   color: c.textPrimary,
  //   fontSize: 16,
  //   fontWeight: "600",
  // },

  enterButtonText: {
    color: c.surface,
    fontSize: 18,
    fontWeight: "700",
  },
  logoImage: {
    width: 240,
    height: 240,
    marginBottom: 12,
     borderRadius: 25,
  }
});
