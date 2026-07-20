/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `copy-link` command */
  export type CopyLink = ExtensionPreferences & {}
  /** Preferences accessible in the `copy-folder-link` command */
  export type CopyFolderLink = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `copy-link` command */
  export type CopyLink = {
  /** Optional POSIX paths (newline-separated) */
  "paths": string
}
  /** Arguments passed to the `copy-folder-link` command */
  export type CopyFolderLink = {}
}

