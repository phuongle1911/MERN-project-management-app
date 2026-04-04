import { defineConfig } from "eslint/config";
import js from "@eslint/js";

export default defineConfig([

	// apply recommended rules to JS files with an override
	{
		extends: ["js/recommended"],
    files: ["**/*.js"],	
    name: "your-project/recommended-rules-with-override",
		plugins: {
			js,
		},
    languageOptions: {
			globals: {
				...globals.browser,
        ...globals.node,
        ...globals.jest
			}
    },
		rules: {
			"no-unused-vars": "warn",
      "no-duplicate-imports":"error"
		},
	},


]);