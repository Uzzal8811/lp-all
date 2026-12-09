<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'xs705102_ruggedbase' );

/** Database username */
define( 'DB_USER', 'xs705102_lpuser' );

/** Database password */
define( 'DB_PASSWORD', 'f6Xn2NTG' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '8I|++)d_znew `sJ#1Nk+|u<shG2DM{J_YUMXm<WpRNy#&OqZlfLFQI82Uf@f4hF' );
define( 'SECURE_AUTH_KEY',  '^|^Z7_L,z_p0 <_leIJ].G^1v/}{iW/?B;buan@]woH]+ec3A-EPB.Nd@yk@3SK5' );
define( 'LOGGED_IN_KEY',    'hjVO!yHemDvc95}}RU9$qBm`X8 q6Fn0YvjaFQFp(|5UDQ;2J.?%g`E/dh?,g/MJ' );
define( 'NONCE_KEY',        'Hy]AX~3:YM*+[O>?oK<UF:BJZqVvE6a7)x8C=ub!w0Xx03+Zw8q0*K_C|{7ip.eV' );
define( 'AUTH_SALT',        ']Jd:{/f}nxAkP=%`B/mm#Dzj{FNPE>9A;Xd=d Zm/FI._i]h/U)24uPtCM[/Od8C' );
define( 'SECURE_AUTH_SALT', '_<dT L=9qsn80,|YG)#2=V`mMuSgm>5IBvU${eGb;<pM`]yd,wKskEeSDCt^3Wj ' );
define( 'LOGGED_IN_SALT',   'e$xkwzqxLoO|rSfmC/O)IwK%nOaK*PFl<kq24Ie$LiMja8v0C6z M)vd;s+kVoOP' );
define( 'NONCE_SALT',       'Fv}G]&dNhr$}_Sqb=bTn)`vumvfqk}C(0if?[1VmM`NM>?)^K0;<dU7o[[t $L6q' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
