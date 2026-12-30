# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

- A test build shows its number beside the branch, like `#test 3.1.2-test.120`

## [3.1.2] - 2026-12-23

### Changed

- Development and tests run on homebridge 2 and vitest 5

### Fixed

- A released version shows its number in the web interface again, instead of `#v3.1.1`
- When the port of the web interface is already taken, the log says so in one clear line
- Stopping Homebridge doesn't wait for a web interface that is still open somewhere
- The version in the readme title

### Security

- ws, semver and parse5 updated for security advisories

## [3.1.1] - 2026-11-04

### Changed

- A test build is named after the commit it was built from, instead of a patch above it
- The test workflow runs on current action versions

## [3.1.0] - 2026-10-30

### Added

- A wait between two outcomes pauses before asking the next
- Outcomes and waits move up and down with arrows
- A trigger devices dropdown on Log, Rules, Mirrors and Sliders leaves out what a kind of device sets off, kept per tab in the browser
- A log line goes to its rule

### Changed

- A condition group, and an outcome's groups, are All, At least 1, None or Not all true, instead of a Not toggle
- Waits are blocks among the outcomes
- A later outcome without a condition reads Or else, and only the last outcome can go without one
- The log says a wait once it is over, as one line: waited 02:00 and ran, or wait called off
- Presses nothing answered count as ignored in the log

### Removed

- The log's filters other than Ignored rules, and its kind column
- State changes from the log

## [3.0.0] - 2026-10-29

### Changed

- States are under Home, in no room, and picked from States in a rule
- A Boolean state is offered only true, false, changes and toggle
- A device is labelled only with how many of its functions reach HomeKit, and not at all when none do
- A rule in two rooms names both, and under a room heading that room comes first

### Removed

- Text states
- Routes, and rule triggers that were a walk along one

## [2.7.1] - 2026-10-27

### Changed

- A rule in several rooms says Whole house or how many, rather than listing them
- A rule's rooms include where its trigger device is, in its name and when sorted by room

### Fixed

- An iPhone or iPad no longer zooms in on a field it focuses

## [2.7.0] - 2026-10-23

### Added

- Routes under Home: a walk along one, start to end, sets a rule off
- Ignored rules can be hidden in the log, and are to begin with

## [2.6.0] - 2026-10-22

### Added

- A Home tab with Rooms and the Zigbee map; a device's room is picked from the list
- Illuminance in lux can be published to HomeKit as a light sensor

### Changed

- The tabs are Devices, Rules, Mirrors, Sliders, Home, Log and Guide, with addresses to match
- Rooms start as Living room, Kitchen, Bedroom and Bathroom, and every device's room is emptied once
- Conditions say is above and is below
- Unused buttons are hidden in Guide to begin with

### Fixed

- A number rising above or falling below a value sets a rule off once, when it crosses it
- The log filter finds lines by what they say and the devices in them
- A condition switched from a time back to a device saves again

## [2.5.0] - 2026-10-19

### Added

- Every tab, device and rule has an address to link to
- Rules on a button in Controllers link to the rule

### Changed

- Sorting and filtering sit on each tab's own line, beside its buttons
- The line explaining each tab is gone

## [2.4.0] - 2026-10-19

### Added

- Internal states can hold Text or a Number as well as true or false
- Devices can be deleted, forgetting everything set for them
- List sections fold away and say how many are in them

### Changed

- State toggles are called internal states
- Every panel saves with Save, marks unsaved changes with `*` and can Revert them

## [2.3.0] - 2026-10-18

### Added

- Ignore as an action: an outcome that stops the rule and sends nothing
- One way mirrors: the rest follow a trigger device, and nothing is copied back

### Changed

- Trigger rows end in `or` and action rows in `and`
- Devices with no kind set are listed first, under Unknown Devices

### Fixed

- A condition after a time condition is joined with `and`

## [2.2.0] - 2026-10-15

### Added

- State toggles: a true or false kept by the plugin, for rules to set and read

## [2.1.3] - 2026-10-15

### Changed

- Rule editors pick a device in two steps: its room, then the device
- Rule dropdowns are narrower and smaller, with the caret set in from the edge

## [2.1.2] - 2026-10-14

### Fixed

- Adding the interface to an iPhone or iPad home screen shows the MQ77 icon rather than a generic letter

## [2.1.1] - 2026-09-24

### Fixed

- Contact sensors read the right way round in HomeKit: a shut door is Closed and an open one Open

## [2.1.0] - 2026-09-23

### Added

- An action can send a notification through ntfy, with the device that set the rule off, what moved on it and its value written into the title and message
- A low battery shows as a red, empty battery in the Devices list, and with an ntfy topic set a warning is sent below 10%, at 5% and at 1%
- Contact, smoke, motion and occupancy sensors reach HomeKit, as do a device's low battery flag and tamper switch. Heat alarms report `smoke`, so they arrive as smoke sensors
- An `occupancy` reading can be set per device to a Motion or an Occupancy sensor, since PIR and mmWave sensors both report it
- Two more device kinds, Alarm and Contact sensor, each with its own icon

### Changed

- The kind picker is in alphabetical order

## [2.0.1] - 2026-09-21

### Fixed

- A rule's switch stays in the top right of its card. A name and a description too wide for one line now take two, rather than carrying the switch down the card with them

## [2.0.0] - 2026-09-18

### Removed

- **Breaking:** timers. An automation with a wait does everything a timer did, so there is one kind of rule where there were two. Timers already configured are dropped on upgrade rather than converted, and the Timers tab is gone

### Added

- An automation can wait between its trigger and everything else: `Optional wait time (mm:ss)`, empty on rules that act at once
- The conditions are asked when the wait runs out rather than when the trigger fired, so "in ten minutes, unless somebody is home by then" asks about ten minutes from now
- The wait is called off when what started it stops being true, starts over when the same thing happens again, and is taken over by another of the rule's triggers
- A rule with a wait shows it in the rule list, and says `waiting 00:30` in the activity log

## [1.7.3] - 2026-09-18

### Added

- A rule set off by a device says so in the activity log: the device, what moved on it, and an arrow, the way a press already read
- A timer names what started the wait on both its lines, and what called it off on the third

### Changed

- A reading is said the way somebody would say it: `Occupied` rather than `Occupancy true`, and `17.2°C` rather than `Temperature 17.2 °C`
- Every line says what set the rule off in one shape, a press included: `Woonkamer Remote: 4 Single Long →`

## [1.7.2] - 2026-09-16

### Added

- A `Sensor` kind for devices that notice something, with a drawing of its own

### Changed

- The kind that was called `Sensor` is now `Thermometer`, which is what its icon always was. A device already marked keeps what it had, so it reads as the new `Sensor` until it is marked again

## [1.7.1] - 2026-09-13

### Added

- An `icon.png` in the repository root, rendered from the favicon at 256 square with the corners transparent

## [1.7.0] - 2026-09-11

### Added

- An action on a number can increase or decrease it rather than set it
- The value is read when the action is sent, so a delayed one counts from what it finds then
- A device that has never said what a value is gets asked, where the source has a way of asking

## [1.6.1] - 2026-09-06

### Changed

- CI: publishing a version now also creates a GitHub release for the tag,
  with that version's changelog section as its notes

## [1.6.0] - 2026-09-03

### Added

- A time of day can set an automation off, on the days it is given
- A time can be a condition too, as a side: `is before 04:00`, `is after sunset -30`
- Sunrise, sunset, dawn and dusk, with an offset in minutes either side
- A latitude and longitude in the plugin settings, which the sun times need
- A timer can ask a condition before it acts

### Changed

- A rule turned away by its conditions reads as `ignored: Conditions not met`
- A test build says `#test` in the footer rather than the version it was cut from

## [1.5.2] - 2026-08-28

### Changed

- The test build's install line reads its authorisation from a file on the machine rather than from an exported variable. Nothing in the plugin changed

## [1.5.1] - 2026-08-27

### Changed

- Published from CI rather than by hand, with provenance, so what is on npm can be traced back to the commit and the workflow that built it

## [1.5.0] - 2026-08-27

The first public release, on npm.

### Added

- The web interface says plainly that it belongs on your own network: anybody past its one password can switch every device it publishes

### Changed

- Installed from npm, the way any Homebridge plugin is installed

## [1.4.1] - 2026-08-27

### Changed

- Installing the plugin no longer asks for `sudo`, which `hb-service add` does not need

### Fixed

- The build's progress messages go to stderr rather than stdout, so anything reading `npm pack --json` gets JSON and nothing else

## [1.4.0] - 2026-08-27

### Added

- A device panel says under Diagnostics whether the broker keeps that device's messages, read from Zigbee2MQTT's own configuration, and the timestamp the device last reported for itself
- Test builds and releases are built on GitHub and published as an installable tarball, so a Raspberry Pi installs what GitHub compiled rather than compiling it itself

### Changed

- When a device was last heard now comes from the device rather than from this plugin, which no longer keeps arrival times of its own. Zigbee2MQTT publishes it once `advanced.last_seen` is turned on; a device that publishes none shows none, since a retained message replayed on connect says nothing about when the device spoke
- What a device is and the topic it lives on move off the card header onto the first line of the open panel, so the header reads as the name, when it was last heard, and what it became in HomeKit
- A device's functions are listed by name within Functions, Settings and Diagnostics, and the tile picker is called what it chooses: the HomeKit tile
- The README says what the settings are for and leaves naming them to the settings form, which describes its own fields more clearly. Installation is the command any plugin is installed with

## [1.3.0] - 2026-08-25

### Added

- A Cycle button for sliders: one button for the whole range, stepping up to the top, back down to off, and up again. It starts upward whenever the level was last set by something else, and ignores a second press within a second, unlike the stepping buttons

### Changed

- The tabs become a dropdown below 960px rather than below 640px, aligned left with the Zigbee2MQTT link still at the end of the line. The Map is in the dropdown now, since a window that narrow can still draw one
- The Controllers tab draws two tables side by side where there is room, marks where one physical button gives way to the next, and drops the `Button | Action` heading row, which said what the two columns say themselves. `controller-config.md` keeps its heading, since a markdown table cannot do without one

### Fixed

- The Clear button is back on the Activity tab, at the end of the line above the log. It was removed altogether when it should only have stood down on a phone, which is what it does now

## [1.2.0] - 2026-08-25

### Added

- The Controllers tab says `In HomeKit` of a button whose press reaches HomeKit, in place of `none` where no rule answers it and underneath the rules where one does
- A HomeKit buttons tick in the header, beside Unused buttons, says whether those lines are wanted. With both down a button nothing answers is left out entirely, in the tables and in `controller-config.md` alike

## [1.1.0] - 2026-08-25

### Added

- A Controllers tab, listing every button of every remote and what it sets off. Buttons nothing answers read as `none` and can be hidden, and the whole overview downloads as `controller-config.md` to keep beside the remote

### Changed

- A press and the rule it sets off read as one line in the activity log, `Woonkamer Remote 4 Single Long → Woonkamer: All Off - ran: 2 actions sent`. Presses that set nothing off keep a line of their own, and start hidden
- Actions read as buttons in the activity log too, `4 Single Long` rather than `4_single_long`
- A slider says what it did in the words somebody would use: `Brightness+ 1/6`, `Brightness- 0/6 (off)`, `On to Brightness 94`
- A mirror says which function it read and which it wrote: `Gang Voor State → Gang Achter State`
- A rule with more than one outcome says which one ran, in quotes
- Held back and nothing to do both read as `ignored`, and a timer called off says so without repeating why
- On a phone a log line stacks into what set it off, which rule, and what it did

## [1.0.0] - 2026-08-24

### Added

- Settings can be downloaded and uploaded from the footer, which is the only copy that survives losing the machine
- The last ten dated copies of the settings are kept in a `backups` folder, one at startup and at most one an hour after that, and one can be taken on the spot from the footer
- A device that carries the same function more than once, such as a three gang switch, can put every channel into a mirror instead of one of them

### Changed

- A remote's actions read as buttons, `1 Single Long` rather than `1_single_long`, and are listed in the order somebody would read them out
- Picking what sets a rule off marks with a `*` any value already used by another automation, slider or timer, so two rules do not end up on one button press by accident
- A rule just added stays at the top of the list until it is saved, including when the list is grouped by room, and has no enabled switch until then
- The footer reads left to right: which build this is, what the settings are doing, and the way out. It says when the last copy was taken and stacks onto two lines on a phone
- Descriptions break after the arrow rather than in the middle of what follows it, in rule lines and in the activity log
- Rule lists redraw far quicker, most of all when grouped by room. A panel is built when it is opened rather than for every rule in the list, sort keys are worked out once rather than inside every comparison, and devices are looked up by name rather than by walking the list
- A settings file that cannot be used says so in a dialog rather than in the corner of the header

### Fixed

- A run that starts with nothing refuses to write over a settings file that has something in it, and says so

## [0.16.1] - 2026-08-24

### Fixed

- Adding a device to a mirror did nothing. The function rows were redrawn with the new device in them, but the group behind them was only written back when something was clicked, so saving sent the members it had before
- Taking devices away until one was left kept a group of one, which mirrors nothing. The save was then refused for a reason nothing on the screen explained, since the row had already gone

## [0.16.0] - 2026-08-24

### Changed

- Signing out and the build label move to a footer at the foot of the page, and how the connection is doing becomes a word beside the title, green when live
- Switching a rule on or off is a tick box in its header, saved as it is clicked. It writes the stored rule with one thing changed, so turning something off does not push half written panel edits out with it
- The "In HomeKit only" and "Enabled only" filters are gone: a rule switched off is still a rule you are looking for
- The activity log reads as three columns with room to breathe, so every description starts in the same place, and can be emptied
- The add buttons read "+ automation", "+ outcome" and the like, and each tab's description says what it is for in one line
- Inputs and selects state their height, since the same padding on both left them a few pixels apart on one row

## [0.15.0] - 2026-08-23

### Added

- A Timers tab waits between one thing and another: a light coming on, thirty seconds, the light going out again. The clock starts again if the same thing happens again, and is called off the moment what started it stops being so, which an automation with a delayed action cannot do. A timer counting when Homebridge restarts is forgotten
- An automation or a timer can be run by hand from its panel, switched on or not, once it has been saved. The conditions still hold sway, and the button is absent while the panel and the stored rule disagree

## [0.14.0] - 2026-08-23

### Added

- Every device takes a name, a room and a kind of its own, set in its panel. They are for the interface: HomeKit keeps rooms in the Home app, where no accessory can set or read them. The name reaches HomeKit only where the source names nothing itself
- Eight kinds, each drawing an icon: Light, Sensor, Controller, Fan, TV, Audio device, Media device and Other
- The device list sorts into groups by room or by kind, and the rule lists by room, meaning the rooms a rule acts in. A rule reaching two rooms is listed under both
- Button presses from a device marked as a Controller appear in the Activity tab, with a filter of their own

### Changed

- A rule is named by the rooms it acts in rather than the room it is set off from: "Study: Nightlight toggle". The rooms come off only under a heading that has said all of them
- The line under a rule's name names devices and counts the rest, rather than spelling out which function of each it writes
- Under a room heading a device from another room keeps its room in its name, since which one it is still matters
- The activity log reads as a sentence, with the outcome and then what happened, and names devices the way every other list does
- Automation triggers and slider buttons are no longer joined by "or"
- The pencil rename button is gone: the name is one of the three fields now, and offered on every device
- Mirror and slider lists sort by name or room only

## [0.13.0] - 2026-08-23

### Added

- A Sliders tab drives a dimmer or a fan from buttons. The level is cut into steps and a press moves it one step, which as automations would be four to six rules that only make sense together. Either button switches the device on when it is off: step up goes to the level the device itself keeps, step down to the bottom of the range. Step down from the first step switches it off rather than leaving a light at zero brightness and still on
- Each slider button takes several triggers, so one slider can be driven by more than one remote

### Changed

- Delete on a rule sits at the far end of the footer, is red, and asks once before deleting anything that has been saved, going back to asking after two seconds. A rule only just added still goes on the first click

### Fixed

- A rule just added disappeared when the list was filtered, or when "Enabled only" was ticked, since it is saved the moment it is added and so starts with a placeholder name and switched off

## [0.12.0] - 2026-08-22

### Added

- A Map tab draws the Zigbee network: the hub on the left and a column per hop out from it, so what reaches it directly and what goes through something else can be read down the page. Every link found is drawn, with the route each device uses picked out, and clicking a device says what it can hear and how well. A device the scan found but nothing connects to is drawn dashed rather than left out
- Automations sorted by trigger are listed under the device that sets them off, one line per trigger, so a remote with six buttons reads as six lines. A rule with several triggers appears under each of them

### Changed

- An outcome is called what it was named in the activity log, falling back to its number
- A rule just added stays at the top of its list until it is saved, rather than sorting under a name nobody has chosen yet
- Sorting automations by target device is gone
- Mirror device selection runs down three columns instead of wrapping across the page
- Described devices sit behind a collapsed panel in the config form, with Rules only moved up under ID

### Fixed

- A child lock ticked on a socket showed nothing in the Home app. HomeKit allows a physical lock on its air services only, so on anything but a fan the lock now gets a switch of its own
- Every healthy router was reported as having failed the network scan, since an empty list of unanswered requests reads as true
- A tick box in the mirror editor was stretched to the width of a value box

## [0.11.0] - 2026-08-22

### Added

- A flat JSON source can describe functions a device has but never reports, such as the speed and swing of a fan. What was described is logged at startup, and a described topic nothing reports on is named in a warning alongside the topics that did
- Outcomes can be named, beside a remove button that is now a plain cross

### Changed

- The automation editor keeps "or", "and" and the buttons that add another on the row they belong to, instead of each on a line of its own
- Remove group sits at the top right of its box
- Outcomes are spaced apart and faintly shaded
- Rule rows have fixed widths, so the columns line up from one row to the next
- Number inputs are styled like every other input instead of unstyled, which is what made the delay box look out of place
- In the config form, described devices sit behind a collapsed panel and Rules only moved up under ID

### Fixed

- Sorting and filtering on the Automation and Mirror tabs, which threw on any rule saved since outcomes arrived and emptied both tabs without saying why
- The device picker in a rule was styled as a device card, since it shared its class

## [0.10.0] - 2026-08-21

### Changed

- The broker is configured as one address, `localhost:1883`, instead of a separate host and port. The port may be left off. A host and port stored separately are still read, so an existing install keeps its broker
- Broker username and password only appear once "Requires authentication" is ticked, and are ignored when it is not

## [0.9.1] - 2026-08-20

### Fixed

- Accessories are no longer dropped and re-added on every start. The catalog is empty before the broker answers because nothing has arrived, not because there is nothing, and removing an accessory makes HomeKit forget which room it is in

## [0.9.0] - 2026-08-20

### Added

- A rule can have several outcomes, each a condition and its own actions. The first that holds runs and the rest are skipped, which is if, else if and else
- Any outcome may be left without a condition, meaning it always holds
- The activity list says which outcome ran, and what each wanted when none did

## [0.8.0] - 2026-08-20

### Added

- Conditions are an expression: groups joined by or, tests within a group joined by and, and any group can be negated
- A rule can have several triggers, any of which fires it
- The interface header shows the version on a released build, or the branch it was built from on any other

### Changed

- Failing an or reports what every branch had against it, rather than only the first

## [0.7.0] - 2026-08-20

### Added

- Activity is its own tab, listing both kinds of rule with each entry saying which it came from
- Each tab offers the controls that suit it: In HomeKit only on Devices, Enabled only on the rule tabs, a checkbox per kind on Activity
- Rule lists can be ordered by name, or by the first device on either side, and filtered by the devices a rule touches as well as its name

### Changed

- Automation and mirrored devices are separate tabs rather than one list behind a checkbox
- Filters and orderings are kept per tab

## [0.6.1] - 2026-08-19

### Added

- Optional link to the Zigbee2MQTT interface in the tab bar, set with `web.zigbee2mqttUrl`

## [0.6.0] - 2026-08-19

### Added

- Sort the device list by name, topic, device or when it was last heard from

### Changed

- Device pickers in rules are always ordered by name, whatever the device list is sorted by

## [0.5.0] - 2026-08-19

### Added

- Rules engine: when something happens on one device, send something to another, across sources
- Triggers, optional conditions and one or more actions, with optional delays
- An action can send a fixed value or match whatever triggered the rule, translated into the target's terms
- Mirror rules: pick devices and the functions to keep in step, every member both trigger and target
- Rule editor and a run log in the web interface
- Devices whose source does not name them can be renamed, from a pencil in the card header
- Show when a device was last heard from, and the local time behind any timestamp value
- Filter devices by name, topic, model or manufacturer, and hide anything not in HomeKit
- Toggle offered as an action wherever a device understands one

### Changed

- Rules never run on retained messages, so reconnecting cannot replay an old press
- Per rule rate limit, a settling window for mirrors, and a rule that runs away is turned off and logged
- Accessory names are corrected to what HomeKit accepts, rather than warned about on every start
- Values that have not moved are no longer sent to HomeKit
- State is copied at startup, and what was loaded is reported in the log

### Fixed

- The interface is sent the words a device uses for on and off, instead of assuming ON and OFF
- Endpoints are named in rule dropdowns, so a device's channels can be told apart
- A characteristic with no value yet reports the last known one rather than failing the read

## [0.4.1] - 2026-08-18

### Changed

- Marked private, since the package is not published. `npm publish` now refuses rather than putting it on the registry by accident
- Installation documents the only route that works, installing from source, rather than leading with an npm package that does not exist

## [0.4.0] - 2026-08-18

First release. Everything below arrived across v0.1.0 to v0.4.0, none of which was published separately.

### Added

- Homebridge platform plugin connecting to one MQTT broker shared by every source
- Pluggable source adapters producing one normalised device model, so the HomeKit mapping never sees a source format
- Zigbee2MQTT source discovering devices and their functions from `bridge/devices`, updating live on joins, renames and removals
- `json-topic` source for publishers that put flat JSON on a topic per device, with properties inferred from the keys seen and unrecognised keys kept rather than dropped
- Sources can be marked rules only, for devices another plugin already publishes to HomeKit
- Password protected web interface listing every device and function, with live values over server sent events
- Tick a function to publish it to HomeKit, applied immediately with no Homebridge restart
- Tile type per endpoint, optional separate accessory per endpoint, and name overrides
- Rename devices whose source does not name them itself
- Filter devices by name, topic, model or manufacturer, and hide anything not in HomeKit
- HomeKit mapping for on/off, brightness, fan speed and swing, thermostat, temperature, humidity, battery and child lock
- Buttons inferred from the actions a device publishes, one service per physical button, with per gesture selection
- Property name to characteristic table, so a new kind of sensor needs no change to the mapper
- Functions with no HomeKit equivalent stay listed and marked, ready for the rules engine
- Persistent state under the Homebridge storage path, kept out of `config.json`
