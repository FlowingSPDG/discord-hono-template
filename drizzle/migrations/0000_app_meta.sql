CREATE TABLE `app_meta` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`key` text NOT NULL,
	`value` text NOT NULL,
	`updated_at` text DEFAULT (datetime('now')) NOT NULL
);

CREATE UNIQUE INDEX `app_meta_key_unique` ON `app_meta` (`key`);
