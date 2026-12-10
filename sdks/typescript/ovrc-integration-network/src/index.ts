export type AccessPointRadio = {
  /**
   * Format: float
   * @description Frequency band of the radio in GHz. E.g. 2.4, 5, 6.
   */
  bandGHz: number;
  /** @description The channels the radio is configured to operate on. E.g. [1, 6, 11] or [36, 40, 44, 48]. */
  channels: AccessPointRadioChannels;
  /** @description How many clients are currently connected via this radio. */
  clientCount?: number | null;
  /** @description Whether the radio is currently enabled. */
  enabled: boolean;
  /**
   * @description An identifier used to uniquely identify it
   *     from other radios on this device.
   */
  id: string;
  /** @description Details regarding operation modes associated with this radio. */
  operationMode: AccessPointRadioOperationMode;
  /** @description Radio statistics. */
  statistics?: AccessPointRadioStatistics | null;
  /** @description The radio's transmit power. */
  txPower?: AccessPointRadioTxPower | null;
};
export type AccessPointRadioChannels = {
  configured: number[];
};
export type AccessPointRadioOperationMode = {
  active: KeyValuePair;
};
export type AccessPointRadios = {
  radios?: AccessPointRadio[] | null;
};
export type AccessPointRadioStatistics = {
  /**
   * Format: number
   * @description Bytes received since the last counter reset.
   */
  bytesRx?: string | null;
  /**
   * Format: number
   * @description Bytes sent since the last counter reset.
   */
  bytesTx?: string | null;
  /**
   * Format: number
   * @description Received packets that errored since the last counter reset.
   */
  packetErrorsRx?: string | null;
  /**
   * Format: number
   * @description Sent packets that errored since the last counter reset.
   */
  packetErrorsTx?: string | null;
  /**
   * Format: number
   * @description Received packets that were dropped since the last counter reset.
   */
  packetsDroppedRx?: string | null;
  /**
   * Format: number
   * @description Sent packets that were dropped since the last counter reset.
   */
  packetsDroppedTx?: string | null;
};
export type AccessPointRadioTxPower = {
  active: TxPowerRange;
};
/**
 * @description A wireless network as broadcast by a single radio.
 *
 *     An SSID broadcast on multiple bands must be returned as one entry per radio,
 *     each with its own id and state. For example, "Home" on 2.4GHz and 5GHz is
 *     returned as two entries, both with the name "Home", each with the radioId
 *     of the radio broadcasting it.
 */
export type AccessPointSSID = {
  /** @description Whether the SSID is not hidden. */
  broadcast?: boolean | null;
  /**
   * @description The BSSID, which is the MAC address address that uniquely identifies an
   *     access point's radio in a Basic Service Set.
   */
  bssid?: string | null;
  /** @description Whether the SSID is currently enabled. */
  enabled: boolean;
  /**
   * @description Uniquely identifies this SSID on a specific radio. Must differ between
   *     entries that share the same name on different radios.
   */
  id: string;
  /** @description The SSID's name. Entries on different radios may share the same name. */
  name: string;
  /** @description The id of the AccessPointRadio broadcasting this SSID. */
  radioId: string;
  /** @description The security mode configured for this SSID. E.g. WPA3-SAE. */
  securityMode?: KeyValuePair | null;
  /** @description A list of VLANs configured with this SSID. */
  vlanIds?: number[] | null;
};
export type AccessPointSSIDs = {
  ssids?: AccessPointSSID[] | null;
};
/**
 * @description Represents a standalone authentication method or "form". This object serves as a mechanism to logically group fields required for authentication.
 *     For example: a device may require an access token to communicate over the LAN. The integration may also support communicating via a cloud api, requiring a clientId and clientSecret.
 *     In this case, the integration would return two Authentication objects, one for the LAN method and one for the cloud method, each with their respective fields and types.
 */
export type Authentication = {
  /** @description A list of authentication fields required for this authentication method. Each field has a type that indicates how the value should be obtained or set. */
  fields?: AuthenticationField[] | null;
  /** @description The unique identifier for this authentication method. This is used when setting authentication values. */
  id?: string;
  /**
   * @description A short description of the authentication method. For example: "Local Network Authentication", "Cloud Authentication", etc...
   *     This will be displayed to the user.
   */
  label?: string;
  /**
   * @description Flags this authentication method as optional,
   *     meaning that the end-user will not be proactively
   *     notified when the "valid" field is false.
   */
  optional?: boolean | null;
  /**
   * @description Reports the state of this authentication method. If false, one or more of the fields are missing or invalid.
   *     There is no way to report the validity of an individual field within the authentication method itself.
   */
  valid?: boolean;
};
/** @description Represents a single field within an authentication method. */
export type AuthenticationField = {
  /**
   * @description Used to specify autocomplete options
   *     for the authentication field.
   */
  autocomplete?: FieldAutocomplete | null;
  /**
   * @description The credential type that best describes the kind
   *     of value stored in value.
   */
  credentialType: AuthenticationFieldCredentialType;
  /** @description The unique identifier for this authentication field. */
  key: string;
  /** @description A short, user-facing label describing this field. For example: "Password", "Access Token", etc... */
  label: string;
  /** @description Whether this field should be treated as an optional input in the UI. */
  optional?: boolean | null;
  /**
   * @description The type of this authentication field, indicating how the value should be obtained or set.
   *     Pay close attention any specific requirements or constraints for the type being used.
   *     - "STRING": An authentication field of type string. For example: a password, pin, preshared-key, access token, etc...
   *
   *     - "PROMPT": Prompt triggers an out-of-band authentication flow. For example: displaying a prompt on the device requesting permissions,
   *     or having a user scan a QR code. There is a 30 second timeout for a prompt to resolve.
   *
   *     If an authentication method's fields list contains a field of type `PROMPT`, it must be the only field present in the list.
   * @enum {string}
   */
  type: "STRING" | "PROMPT";
  /**
   * @description The current value of this authentication field. This typically only applies for the STRING types, but
   *     may be populated for other authentication types as well.
   */
  value?: string | null;
};
export type AuthenticationFieldCredentialType = {
  /**
   * @description - "OTHER":
   *
   *     - "USERNAME":
   *
   *     - "CLIENTID":
   *
   *     - "CLIENTSECRET":
   *
   *     - "PASSWORD":
   *
   *     - "ACCESSTOKEN":
   *
   *     - "APIKEY":
   * @enum {string}
   */
  type:
    | "OTHER"
    | "USERNAME"
    | "CLIENTID"
    | "CLIENTSECRET"
    | "PASSWORD"
    | "ACCESSTOKEN"
    | "APIKEY";
};
/** @description Input type for setting the value of a single authentication field. */
export type AuthenticationFieldInput = {
  /** @description The unique identifier of the authentication field to set. */
  key: string;
  /** @description The value to set for this authentication field. */
  value: string;
};
/**
 * @description Input type for setting authentication values on an authentication method.
 *     This is only applicable for authentication methods composed of STRING fields.
 */
export type AuthenticationInput = {
  /** @description The list of field values to set for this authentication method. */
  fields: AuthenticationFieldInput[];
  /** @description The unique identifier of the authentication method to set values for. */
  id: string;
};
export type ChipTemperature = {
  /**
   * Format: float
   * @description The current temperature reported by the device
   *     for the relevant hardware.
   */
  current: number;
  /**
   * Format: float
   * @description The threshold at which point the temperature
   *     has reached a critical state on the associated hardware.
   */
  thresholdCritical?: number | null;
  /**
   * Format: float
   * @description The threshold at which point the temperature
   *     has reached a warning state on the associated hardware.
   */
  thresholdWarning?: number | null;
};
export type DHCP = {
  /**
   * @description The number of addresses within the ipRange
   *     that are free.
   */
  addressPoolAvailable?: number | null;
  /**
   * @description The number of addresses within the ipRange
   *     that have been allocated.
   */
  addressPoolUsed?: number | null;
  /** @description The range of IPs that can be allocated via DHCP. */
  ipRange?: IPRange | null;
  /**
   * @description The DHCP mode configured on the device.
   *     - "SERVER": DHCP exists on the network, and addressing is handled
   *     by this device.
   *
   *     - "RELAY": DHCP exists on the network, but addressing is not handled
   *     by this device.
   *
   *     - "NONE": This device does not handle or relay DHCP.
   * @enum {string}
   */
  mode: "SERVER" | "RELAY" | "NONE";
};
export type DispatchAuthenticationPrompt = RPCRequestBase & {
  /** @enum {string} */
  method: "dispatchAuthenticationPrompt";
  params: DispatchAuthenticationPromptParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "dispatchAuthenticationPrompt";
};
export type DispatchAuthenticationPromptArgs = {
  authenticationId: string;
};
export type DispatchAuthenticationPromptParams = {
  args: DispatchAuthenticationPromptArgs;
  includeFields?: ("id" | "label" | "valid" | "optional" | "fields")[];
};
export type DispatchAuthenticationPromptResponse = RPCMethodResult & {
  result?: DispatchAuthenticationPromptResult;
};
export type DispatchAuthenticationPromptResult = Authentication;
export type DispatchFirmwareUpdate = RPCRequestBase & {
  /** @enum {string} */
  method: "dispatchFirmwareUpdate";
  params: DispatchFirmwareUpdateParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "dispatchFirmwareUpdate";
};
export type DispatchFirmwareUpdateArgs = {
  versionId: string;
};
export type DispatchFirmwareUpdateParams = {
  args: DispatchFirmwareUpdateArgs;
  includeFields?: ("version" | "status")[];
};
export type DispatchFirmwareUpdateResponse = RPCMethodResult & {
  result?: DispatchFirmwareUpdateResult;
};
export type DispatchFirmwareUpdateResult = Firmware;
/**
 * @description Atomically power cycle the specified POE port.
 *     An integration communicates its support for this method
 *     via the PortPOE.canAtomicPowerCycle field.
 *
 *     This method dispatches the power cycle, and immediately
 *     returns, without waiting for the device to signal
 *     the cycle has completed.
 */
export type DispatchPortPOEAtomicPowerCycle = RPCRequestBase & {
  /** @enum {string} */
  method: "dispatchPortPOEAtomicPowerCycle";
  params: DispatchPortPOEAtomicPowerCycleParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "dispatchPortPOEAtomicPowerCycle";
};
export type DispatchPortPOEAtomicPowerCycleArgs = {
  portIds: string[];
};
export type DispatchPortPOEAtomicPowerCycleParams = {
  args: DispatchPortPOEAtomicPowerCycleArgs;
  includeFields?: ("portId" | "success" | "error")[];
};
export type DispatchPortPOEAtomicPowerCycleResponse = RPCMethodResult & {
  result?: DispatchPortPOEAtomicPowerCycleResult;
};
export type DispatchPortPOEAtomicPowerCycleResult = PortPOEPowerCycleResult[];
/**
 * @description Dispatch a device reboot. The integration should NOT wait until the reboot has completed.
 *     The resulting boolean reflects whether the reboot was dispatched.
 */
export type DispatchPowerReboot = RPCRequestBase & {
  /** @enum {string} */
  method: "dispatchPowerReboot";
  params: DispatchPowerRebootParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "dispatchPowerReboot";
};
export type DispatchPowerRebootArgs = Record<string, unknown>;
export type DispatchPowerRebootParams = {
  args: DispatchPowerRebootArgs;
  includeFields?: never[];
};
export type DispatchPowerRebootResponse = RPCMethodResult & {
  result?: DispatchPowerRebootResult;
};
export type DispatchPowerRebootResult = boolean;
export type FieldAutocomplete = {
  /** @description A list of options available for the field. */
  options: string[];
  /**
   * @description If strict is true the UI will require
   *     the value be one of the provided options
   *     in order for the form to be considered valid.
   */
  strict?: boolean | null;
};
export type Firmware = {
  status?: FirmwareStatus;
  version?: FirmwareVersion | null;
};
export type FirmwareStatus = {
  /**
   * @description The current status of any ongoing firmware update operation.
   *     - "UNSUPPORTED": Indicates that the integration does not support monitoring firmware update status, or that it cannot determine the current status of a firmware update operation.
   *     This DOES NOT indicate that the integration does not support firmware updates at all. See the `updateCandidates` field on the firmware type for that information.
   *
   *     - "READY": Communicates that the device is ready to begin a firmware update, and supports monitoring the status of the update once it has begun.
   *     This does not indicate that a firmware update is available. See the `updateCandidates` field on the firmware type for that information.
   *
   *     - "COMPLETE": Indicates that the firmware update has completed successfully.
   *
   *     - "INPROGRESS": Indicates that a firmware update is currently in progress.
   *
   *     - "FAILED": Indicates that the firmware update has failed.
   * @enum {string}
   */
  updateStatus: "UNSUPPORTED" | "READY" | "COMPLETE" | "INPROGRESS" | "FAILED";
};
export type FirmwareVersion = {
  /** @description The current firmware version details for the device. */
  current?: FirmwareVersionDetails | null;
  /**
   * @description A list of firmware versions available for update.
   *     A non-empty list indicates that a firmware update is available and that this integration supports dispatching firmware updates.
   *
   *     A null value indicates that the integration does not support firmware updates, or that it cannot determine if there are any updates available.
   *     An empty list indicates that there are no firmware updates currently available for this device, but that the integration does support firmware updates.
   */
  updateCandidates?: FirmwareVersionDetails[] | null;
};
/** @description An object describing an available firmware version for the device. */
export type FirmwareVersionDetails = {
  /** @description A url pointing to documentation for this firmware version. This is used for display purposes in the UI when listing available firmware versions, and can be used by the user to learn more about this firmware version before deciding to update. */
  documentationUrl?: string | null;
  /** @description A user-friendly name for this firmware version. This is used for display purposes in the UI when listing available firmware versions. */
  friendlyName: string;
  /** @description A unique identifier for this firmware version. This is used when dispatching a firmware update to specify which version to update to. */
  id: string;
  /**
   * Format: date-time
   * @description The date this firmware version was released.
   */
  releaseDate?: string | null;
  /** @description A description of the changes included in this firmware version. This is used for display purposes in the UI when listing available firmware versions. */
  releaseNotes?: string | null;
  /** @description The size of the firmware file in bytes. */
  size?: number | null;
};
/** @description Authentication methods supported by the integration. */
export type GetAuthentication = RPCRequestBase & {
  /** @enum {string} */
  method: "getAuthentication";
  params: GetAuthenticationParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getAuthentication";
};
export type GetAuthenticationArgs = Record<string, unknown>;
export type GetAuthenticationParams = {
  args: GetAuthenticationArgs;
  includeFields?: "methods"[];
};
export type GetAuthenticationResponse = RPCMethodResult & {
  result?: GetAuthenticationResult;
};
export type GetAuthenticationResult = IntegrationAuthentication | null;
/** @description Firmware metadata reported by the device. */
export type GetFirmware = RPCRequestBase & {
  /** @enum {string} */
  method: "getFirmware";
  params: GetFirmwareParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getFirmware";
};
export type GetFirmwareArgs = Record<string, unknown>;
export type GetFirmwareParams = {
  args: GetFirmwareArgs;
  includeFields?: ("version" | "status")[];
};
export type GetFirmwareResponse = RPCMethodResult & {
  result?: GetFirmwareResult;
};
export type GetFirmwareResult = Firmware | null;
export type GetMetadata = RPCRequestBase & {
  /** @enum {string} */
  method: "getMetadata";
  params: GetMetadataParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getMetadata";
};
export type GetMetadataArgs = Record<string, unknown>;
export type GetMetadataParams = {
  args: GetMetadataArgs;
  includeFields?: ("userManualURL" | "knowledgeBaseURL" | "dataAcquisition")[];
};
export type GetMetadataResponse = RPCMethodResult & {
  result?: GetMetadataResult;
};
export type GetMetadataResult = Metadata | null;
export type GetNetwork = RPCRequestBase & {
  /** @enum {string} */
  method: "getNetwork";
  params: GetNetworkParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getNetwork";
};
export type GetNetworkArgs = Record<string, unknown>;
export type GetNetworkParams = {
  args: GetNetworkArgs;
  includeFields?: "interfaces"[];
};
export type GetNetworkResponse = RPCMethodResult & {
  result?: GetNetworkResult;
};
export type GetNetworkResult = Network | null;
export type GetPoe = RPCRequestBase & {
  /** @enum {string} */
  method: "getPoe";
  params: GetPoeParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getPoe";
};
export type GetPoeArgs = Record<string, unknown>;
export type GetPoeParams = {
  args: GetPoeArgs;
  includeFields?: ("budgetWatts" | "consumedWatts")[];
};
export type GetPoeResponse = RPCMethodResult & {
  result?: GetPoeResult;
};
export type GetPoeResult = POE | null;
export type GetPorts = RPCRequestBase & {
  /** @enum {string} */
  method: "getPorts";
  params: GetPortsParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getPorts";
};
export type GetPortsArgs = Record<string, unknown>;
export type GetPortsParams = {
  args: GetPortsArgs;
  includeFields?: "ports"[];
};
export type GetPortsResponse = RPCMethodResult & {
  result?: GetPortsResult;
};
export type GetPortsResult = Ports | null;
export type GetPower = RPCRequestBase & {
  /** @enum {string} */
  method: "getPower";
  params: GetPowerParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getPower";
};
export type GetPowerArgs = Record<string, unknown>;
export type GetPowerParams = {
  args: GetPowerArgs;
  includeFields?: "canReboot"[];
};
export type GetPowerResponse = RPCMethodResult & {
  result?: GetPowerResult;
};
export type GetPowerResult = Power | null;
export type GetSddp = RPCRequestBase & {
  /** @enum {string} */
  method: "getSddp";
  params: GetSddpParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getSddp";
};
export type GetSddpArgs = Record<string, unknown>;
export type GetSddpParams = {
  args: GetSddpArgs;
  includeFields?: ("enabled" | "canSetEnabled")[];
};
export type GetSddpResponse = RPCMethodResult & {
  result?: GetSddpResult;
};
export type GetSddpResult = SDDP | null;
export type GetSnmp = RPCRequestBase & {
  /** @enum {string} */
  method: "getSnmp";
  params: GetSnmpParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getSnmp";
};
export type GetSnmpArgs = Record<string, unknown>;
export type GetSnmpCredentials = RPCRequestBase & {
  /** @enum {string} */
  method: "getSnmpCredentials";
  params: GetSnmpCredentialsParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getSnmpCredentials";
};
export type GetSnmpCredentialsArgs = Record<string, unknown>;
export type GetSnmpCredentialsParams = {
  args: GetSnmpCredentialsArgs;
  includeFields?: (
    | "v2ReadCommunity"
    | "v2WriteCommunity"
    | "v3ReadUser"
    | "v3WriteUser"
  )[];
};
export type GetSnmpCredentialsResponse = RPCMethodResult & {
  result?: GetSnmpCredentialsResult;
};
export type GetSnmpCredentialsResult = SNMPCredentials | null;
export type GetSnmpParams = {
  args: GetSnmpArgs;
  includeFields?: (
    | "enabled"
    | "canSetEnabled"
    | "canSetCredentials"
    | "v2"
    | "v3"
  )[];
};
export type GetSnmpResponse = RPCMethodResult & {
  result?: GetSnmpResult;
};
export type GetSnmpResult = SNMP | null;
export type GetStatistics = RPCRequestBase & {
  /** @enum {string} */
  method: "getStatistics";
  params: GetStatisticsParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getStatistics";
};
export type GetStatisticsArgs = Record<string, unknown>;
export type GetStatisticsParams = {
  args: GetStatisticsArgs;
  includeFields?: (
    | "uptimeSeconds"
    | "mainChipTemperature"
    | "memory"
    | "cpu"
    | "power"
  )[];
};
export type GetStatisticsResponse = RPCMethodResult & {
  result?: GetStatisticsResult;
};
export type GetStatisticsResult = Statistics | null;
export type GetSystem = RPCRequestBase & {
  /** @enum {string} */
  method: "getSystem";
  params: GetSystemParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getSystem";
};
export type GetSystemArgs = Record<string, unknown>;
export type GetSystemParams = {
  args: GetSystemArgs;
  includeFields?: ("model" | "brand" | "serialNumber" | "contactInformation")[];
};
export type GetSystemResponse = RPCMethodResult & {
  result?: GetSystemResult;
};
export type GetSystemResult = System | null;
export type GetVlans = RPCRequestBase & {
  /** @enum {string} */
  method: "getVlans";
  params: GetVlansParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getVlans";
};
export type GetVlansArgs = Record<string, unknown>;
export type GetVlansParams = {
  args: GetVlansArgs;
  includeFields?: "vlans"[];
};
export type GetVlansResponse = RPCMethodResult & {
  result?: GetVlansResult;
};
export type GetVlansResult = VLANs | null;
export type GetWirelessNetworks = RPCRequestBase & {
  /** @enum {string} */
  method: "getWirelessNetworks";
  params: GetWirelessNetworksParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getWirelessNetworks";
};
export type GetWirelessNetworksArgs = Record<string, unknown>;
export type GetWirelessNetworksParams = {
  args: GetWirelessNetworksArgs;
  includeFields?: "ssids"[];
};
export type GetWirelessNetworksResponse = RPCMethodResult & {
  result?: GetWirelessNetworksResult;
};
export type GetWirelessNetworksResult = AccessPointSSIDs | null;
export type GetWirelessRadios = RPCRequestBase & {
  /** @enum {string} */
  method: "getWirelessRadios";
  params: GetWirelessRadiosParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "getWirelessRadios";
};
export type GetWirelessRadiosArgs = Record<string, unknown>;
export type GetWirelessRadiosParams = {
  args: GetWirelessRadiosArgs;
  includeFields?: "radios"[];
};
export type GetWirelessRadiosResponse = RPCMethodResult & {
  result?: GetWirelessRadiosResult;
};
export type GetWirelessRadiosResult = AccessPointRadios | null;
/** @description The container for all authentication items. */
export type IntegrationAuthentication = {
  /**
   * @description A list of authentication methods required or
   *     available for a user to use.
   */
  methods?: Authentication[] | null;
};
export type IPRange = {
  /**
   * Format: ipv4
   * @description The end address of this ip range.
   *     The range includes its end.
   */
  end: string;
  /**
   * Format: ipv4
   * @description The start address of this ip range.
   *     The range includes its start.
   */
  start: string;
};
/** @description The IPv4 configuration for a network interface, including the assigned address, netmask, gateway, and dns servers. */
export type IPv4Config = {
  /**
   * Format: ipv4
   * @description The IPv4 address assigned to the device.
   *     This may be null if the device does not expose this information.
   */
  address?: string | null;
  /**
   * @description A list of dns servers assigned to the device.
   *     The list must return at most 3 servers.
   */
  dnsServers?: string[] | null;
  /**
   * Format: ipv4
   * @description The IPv4 gateway assigned to the device.
   */
  gateway?: string | null;
  /**
   * Format: ipv4
   * @description The IPv4 netmask assigned to the device.
   */
  netmask?: string | null;
};
/** @description IPv4 network settings for a network interface, including the effective configuration, static configuration, and supported address types. */
export type IPv4Settings = {
  /**
   * @description The currently active address type for this network interface.
   *     - "DHCP": Address, netmask, gateway, and DNS are obtained via DHCP.
   *
   *     - "DHCP_STATIC_DNS": DHCP address, netmask, and gateway, with static DNS.
   *
   *     - "STATIC": Address, netmask, gateway, and DNS are statically configured.
   *
   *     - "STATIC_DHCP_DNS": Static address, netmask, and gateway, with DNS obtained via DHCP.
   * @enum {string|null}
   */
  addressType?:
    | "DHCP"
    | "DHCP_STATIC_DNS"
    | "STATIC"
    | "STATIC_DHCP_DNS"
    | null;
  /**
   * @description A list of supported address types for this network interface,
   *     which can be changed if canSet is true.
   */
  addressTypes?:
    | ("DHCP" | "DHCP_STATIC_DNS" | "STATIC" | "STATIC_DHCP_DNS")[]
    | null;
  /**
   * @description Whether this interface's IPv4 configuration can be changed right now, given the
   *     device's current state. Independent of enabled and canEnable on the interface.
   */
  canSet: boolean;
  /**
   * @description The number of dns servers the network interface supports.
   *     This value may be at most 3.
   */
  dnsServerCount: number;
  /** @description The configuration currently in effect on this network interface. */
  effective?: IPv4Config | null;
  /** @description Where applicable, the static IPv4 configuration for this network interface. */
  static?: IPv4Config | null;
};
/** @description The configuration for a given static network interface. */
export type IPv4StaticConfigInput = {
  /**
   * Format: ipv4
   * @description IPv4 address configuration for this network interface.
   */
  address?: string | null;
  /** @description DNS server configuration. */
  dnsServers?: string[] | null;
  /**
   * Format: ipv4
   * @description Gateway configuration, where applicable.
   */
  gateway?: string | null;
  /**
   * Format: ipv4
   * @description Netmask configuration, where applicable.
   */
  netmask?: string | null;
};
export type KeyValuePair = {
  canonicalId?: string | null;
  friendlyName: string;
  key: string;
};
export type Metadata = {
  dataAcquisition?: KeyValuePair[] | null;
  /** Format: uri */
  knowledgeBaseURL?: string | null;
  /** Format: uri */
  userManualURL?: string | null;
};
/** @description The device's network information. */
export type Network = {
  /** @description A list of available network interfaces on the device, such as Wi-Fi adapters and Ethernet ports. */
  interfaces?: NetworkInterface[] | null;
};
/** @description Updates to apply to the device's network configuration. */
export type NetworkConfigInput = {
  /** @description The interfaces to update, with their configuration. */
  interfaces: NetworkInterfaceConfigInput[];
};
/** @description A network interface on the device, such as a Wi-Fi adapter or Ethernet port. */
export type NetworkInterface = {
  /**
   * @description The adapter type of this interface.
   *     If the value of this field is "UNKNOWN",
   *     but wifi is non-null, "WIRELESS" will be inferred as the type.
   *
   *     A null value is equivalent to "UNKNOWN".
   *     - "UNKNOWN":
   *
   *     - "WIRED":
   *
   *     - "WIRELESS":
   * @enum {string|null}
   */
  adapterType?: "UNKNOWN" | "WIRED" | "WIRELESS" | null;
  /**
   * @description Whether this network interface can be enabled via the integration.
   *     Null indicates the integration does not support changing the enabled status of
   *     any network interfaces. False indicates the network interface cannot be enabled,
   *     but the integration does support changing the enabled status of network interfaces
   *     where canEnable is true.
   */
  canEnable?: boolean | null;
  /** @description Whether this network interface is currently enabled. */
  enabled: boolean;
  /** @description A user-friendly name for this network interface, such as "Wi-Fi", "Ethernet", "eth0", etc... */
  friendlyName: string;
  /** @description A unique identifier for this network interface. This is used when setting network configuration, if supported. */
  id: string;
  /** @description The IPv4 settings for this network interface. */
  ipv4?: IPv4Settings | null;
  /** @description The network interface's mac address. */
  macAddress?: string | null;
  /**
   * @description Details about the Wi-Fi connection for this network interface.
   *     If this value is null, it is assumed that the network interface is a wired connection.
   */
  wifi?: WifiInfo | null;
};
/** @description Used when updating the network interface configuration for a device. */
export type NetworkInterfaceConfigInput = {
  /**
   * @description Whether to enable or disable this network interface.
   *     This value is only relevant when the network interface canEnable field is non-null.
   *     A null value in this field should be treated as "no change" to the enabled status of the network interface.
   */
  enabled?: boolean | null;
  /** @description The unique identifier of the network interface to update the configuration for. */
  id: string;
  /** @description The configuration for the network interface's IPv4 settings. If null, the IPv4 configuration should not be changed. */
  ipv4?: NetworkIPv4ConfigInput | null;
};
export type NetworkIPv4ConfigInput = {
  /**
   * @description The address type to use for the network interface.
   *     - "DHCP": Address, netmask, gateway, and DNS are obtained via DHCP.
   *
   *     - "DHCP_STATIC_DNS": DHCP address, netmask, and gateway, with static DNS.
   *
   *     - "STATIC": Address, netmask, gateway, and DNS are statically configured.
   *
   *     - "STATIC_DHCP_DNS": Static address, netmask, and gateway, with DNS obtained via DHCP.
   * @enum {string}
   */
  addressType: "DHCP" | "DHCP_STATIC_DNS" | "STATIC" | "STATIC_DHCP_DNS";
  /** @description Static IPv4 configuration, if applicable. */
  static?: IPv4StaticConfigInput | null;
};
/** @description Global device POE configuration and states. */
export type POE = {
  /**
   * Format: float
   * @description The wattage budget for POE, across the entire device.
   */
  budgetWatts?: number;
  /**
   * Format: float
   * @description The actual wattage being consumed, across the entire device.
   */
  consumedWatts?: number;
};
export type Port = {
  id?: string;
  label?: PortLabel;
  link?: PortLink | null;
  /**
   * @description The MAC address of the network interface this port belongs to,
   *     as seen by other devices on the network (e.g. in a router's DHCP or ARP table).
   */
  macAddress?: string | null;
  /**
   * @description Must match the id of an interface returned in network interfaces
   *     which holds this port's IP configuration. For example, a router's
   *     WAN port would reference the interface with the WAN's address,
   *     netmask, gateway, and DNS servers.
   */
  networkInterfaceId?: string | null;
  /**
   * @description The physical port's position on the device, used for ordering.
   *     Must be unique across all ports on the device.
   */
  number?: number | null;
  /**
   * @description POE information related to the current port.
   *     If this value is null, it communicates the port
   *     does not support POE at all.
   */
  poe?: PortPOE | null;
  statistics?: PortStatistics | null;
  /**
   * @description - "WAN":
   *
   *     - "LAN":
   * @enum {string}
   */
  type?: "WAN" | "LAN";
  vlan?: PortVLAN | null;
};
export type PortLabel = {
  /**
   * @description If true, the integration AND device supports setting the port label.
   *     If false, the integration supports settings the port label but the device does not.
   *     If null, the integration never supports updating the label, regardless of whether the device does.
   */
  canSet?: boolean | null;
  /**
   * @description The default label used to distinguish the port.
   *     Ex. port's name as printed on the device, e.g. "WAN1", "SFP2", or "Port 3".
   */
  factoryValue: string;
  /**
   * @description A regular expresssion which matches only valid port label values.
   *     This is used to surface invalid field values to end users in OvrC. The value passed to the integration is not guaranteed to match the provided pattern.
   *     It is up to the integration to perform any necessary validation against the provided input.
   *
   *     The regex pattern must conform to JavaScript's regular expression syntax:
   *     https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions.
   */
  validationRegex?: string | null;
  /** @description The port's current label. */
  value: string;
};
export type PortLabelInput = {
  /** @description The label that should be applied to the target port. */
  label: string;
  /** @description The target port id. */
  portId: string;
};
export type PortLink = {
  /**
   * @description - "FULL":
   *
   *     - "HALF":
   * @enum {string|null}
   */
  duplexMode?: "FULL" | "HALF" | null;
  speedMbpsMax?: number | null;
  speedMbpsNegotiated?: number | null;
  /** @description Whether the port is currently active and connected to a device. */
  up: boolean;
};
export type PortPOE = {
  /**
   * Format: float
   * @description The wattage budget for POE on the current port.
   */
  budgetWatts?: number | null;
  /**
   * @description Whether the current port supports atomically cycling its power.
   *     This must be done in a single operation communicated to the
   *     networking device on which the port exists.
   *
   *     Multiple requests being issued,
   *     such as a sequence of turning off the port's power,
   *     and then turning it back on,
   *     can lead to loss of communication with the device.
   *
   *     A null value here communicates the integration
   *     never supports power cycling.
   *
   *     If this is true, the dispatchPortPOEAtomicPowerCycle RPC method must be supported.
   */
  canAtomicPowerCycle?: boolean | null;
  /**
   * @description Whether the current port supports enabling and disabling POE.
   *     A null value here communicates the integration itself
   *     does not support enabling POE.
   */
  canEnable?: boolean | null;
  /**
   * Format: float
   * @description The actual wattage being consumed on the current port.
   */
  consumedWatts?: number | null;
  /** @description Whether POE is enabled on the current port. */
  enabled: boolean;
};
export type PortPOEEnabledInput = {
  poeEnabled: boolean;
  portId: string;
};
export type PortPOEPowerCycleResult = {
  error?: string | null;
  portId?: string;
  success?: boolean;
};
export type Ports = {
  ports?: Port[] | null;
};
export type PortStatistics = {
  /**
   * Format: number
   * @description Bytes received since the last counter reset.
   */
  bytesRx?: string | null;
  /**
   * Format: number
   * @description Bytes sent since the last counter reset.
   */
  bytesTx?: string | null;
  /**
   * Format: number
   * @description Received packets that errored since the last counter reset.
   */
  packetErrorsRx?: string | null;
  /**
   * Format: number
   * @description Sent packets that errored since the last counter reset.
   */
  packetErrorsTx?: string | null;
};
export type PortVLAN = {
  /**
   * @description A string describing how VLANs are managed on this port.
   *
   *     Some common modes include:
   *
   *       ACCESS mode is suitable for ports connected to end stations or end users.
   *       ACCESS ports participate only in one VLAN.
   *       They accept both tagged and untagged packets, but always transmit untagged packets.
   *
   *       DYNAMIC mode enables a custom configuration of a port.
   *       The user configures the DYNAMIC port VLAN attributes such as membership, PVID, tagging, ingress filter, etc.,
   *       using the settings on the Port Configuration page.
   *
   *       TRUNK mode is intended for ports that are connected to other switches.
   *       TRUNK ports can participate in multiple VLANs and accept both tagged and untagged packets.
   *       All VLANs are automatically added in this mode.
   *
   *     An integration is welcome to provide custom values that better describe
   *     the current mode on the port (e.g. DYNAMIC DESIRABLE).
   */
  switchportMode?: string | null;
  taggedIds?: number[] | null;
  untaggedId?: number | null;
};
export type Power = {
  /** @description Indicates whether the device supports a reboot action. */
  canReboot?: boolean | null;
};
export type RPCError = {
  /** @description JSON-RPC 2.0 error code. Codes in the range -32768 to -32000 are reserved for pre-defined errors. */
  code: number;
  /** @description Optional additional error information */
  data?: unknown;
  message: string;
};
export type RPCErrorResponse = {
  error: RPCError;
  id: string;
  /** @enum {string} */
  jsonrpc: "2.0";
};
export type RPCMethod =
  | DispatchAuthenticationPrompt
  | DispatchFirmwareUpdate
  | DispatchPortPOEAtomicPowerCycle
  | DispatchPowerReboot
  | GetAuthentication
  | GetFirmware
  | GetMetadata
  | GetNetwork
  | GetPoe
  | GetPorts
  | GetPower
  | GetSddp
  | GetSnmp
  | GetSnmpCredentials
  | GetStatistics
  | GetSystem
  | GetVlans
  | GetWirelessNetworks
  | GetWirelessRadios
  | SetAuthentication
  | SetNetworkConfig
  | SetPortLabels
  | SetPortPOEEnabled
  | SetSDDPEnabled
  | SetSNMPCredentials
  | SetSNMPEnabled;
export type RPCMethodResult = {
  id: string;
  /** @enum {string} */
  jsonrpc: "2.0";
  /** @description The method result. Type is defined by the specific method. */
  result: unknown;
};
export type RPCMethods = RPCMethod[];
export type RPCRequestBase = {
  id: string;
  /** @enum {string} */
  jsonrpc: "2.0";
};
export type RPCSuccessResponse =
  | DispatchAuthenticationPromptResponse
  | DispatchFirmwareUpdateResponse
  | DispatchPortPOEAtomicPowerCycleResponse
  | DispatchPowerRebootResponse
  | GetAuthenticationResponse
  | GetFirmwareResponse
  | GetMetadataResponse
  | GetNetworkResponse
  | GetPoeResponse
  | GetPortsResponse
  | GetPowerResponse
  | GetSddpResponse
  | GetSnmpResponse
  | GetSnmpCredentialsResponse
  | GetStatisticsResponse
  | GetSystemResponse
  | GetVlansResponse
  | GetWirelessNetworksResponse
  | GetWirelessRadiosResponse
  | SetAuthenticationResponse
  | SetNetworkConfigResponse
  | SetPortLabelsResponse
  | SetPortPOEEnabledResponse
  | SetSDDPEnabledResponse
  | SetSNMPCredentialsResponse
  | SetSNMPEnabledResponse;
export type SDDP = {
  /**
   * @description Whether SDDP can be enabled or disabled right now.
   *     Null indicates the integration does not support enabling or disabling SDDP.
   */
  canSetEnabled?: boolean | null;
  enabled?: boolean;
};
export type SetAuthentication = RPCRequestBase & {
  /** @enum {string} */
  method: "setAuthentication";
  params: SetAuthenticationParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setAuthentication";
};
export type SetAuthenticationArgs = {
  auth: AuthenticationInput;
};
export type SetAuthenticationParams = {
  args: SetAuthenticationArgs;
  includeFields?: ("id" | "label" | "valid" | "optional" | "fields")[];
};
export type SetAuthenticationResponse = RPCMethodResult & {
  result?: SetAuthenticationResult;
};
export type SetAuthenticationResult = Authentication;
export type SetNetworkConfig = RPCRequestBase & {
  /** @enum {string} */
  method: "setNetworkConfig";
  params: SetNetworkConfigParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setNetworkConfig";
};
export type SetNetworkConfigArgs = {
  config: NetworkConfigInput;
};
export type SetNetworkConfigParams = {
  args: SetNetworkConfigArgs;
  includeFields?: "interfaces"[];
};
export type SetNetworkConfigResponse = RPCMethodResult & {
  result?: SetNetworkConfigResult;
};
export type SetNetworkConfigResult = Network;
export type SetPortLabels = RPCRequestBase & {
  /** @enum {string} */
  method: "setPortLabels";
  params: SetPortLabelsParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setPortLabels";
};
export type SetPortLabelsArgs = {
  updates: PortLabelInput[];
};
export type SetPortLabelsParams = {
  args: SetPortLabelsArgs;
  includeFields?: (
    | "id"
    | "number"
    | "label"
    | "type"
    | "macAddress"
    | "networkInterfaceId"
    | "vlan"
    | "link"
    | "statistics"
    | "poe"
  )[];
};
export type SetPortLabelsResponse = RPCMethodResult & {
  result?: SetPortLabelsResult;
};
export type SetPortLabelsResult = Port[];
/**
 * @description Used to enable or disable POE on the specified port.
 *     Support for this method is communicated via the
 *     PortPOE.canSetEnabled field.
 */
export type SetPortPOEEnabled = RPCRequestBase & {
  /** @enum {string} */
  method: "setPortPOEEnabled";
  params: SetPortPOEEnabledParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setPortPOEEnabled";
};
export type SetPortPOEEnabledArgs = {
  updates: PortPOEEnabledInput[];
};
export type SetPortPOEEnabledParams = {
  args: SetPortPOEEnabledArgs;
  includeFields?: (
    | "id"
    | "number"
    | "label"
    | "type"
    | "macAddress"
    | "networkInterfaceId"
    | "vlan"
    | "link"
    | "statistics"
    | "poe"
  )[];
};
export type SetPortPOEEnabledResponse = RPCMethodResult & {
  result?: SetPortPOEEnabledResult;
};
export type SetPortPOEEnabledResult = Port[];
export type SetSDDPEnabled = RPCRequestBase & {
  /** @enum {string} */
  method: "setSDDPEnabled";
  params: SetSDDPEnabledParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setSDDPEnabled";
};
export type SetSDDPEnabledArgs = {
  enabled: boolean;
};
export type SetSDDPEnabledParams = {
  args: SetSDDPEnabledArgs;
  includeFields?: ("enabled" | "canSetEnabled")[];
};
export type SetSDDPEnabledResponse = RPCMethodResult & {
  result?: SetSDDPEnabledResult;
};
export type SetSDDPEnabledResult = SDDP;
export type SetSNMPCredentials = RPCRequestBase & {
  /** @enum {string} */
  method: "setSNMPCredentials";
  params: SetSNMPCredentialsParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setSNMPCredentials";
};
export type SetSNMPCredentialsArgs = {
  input: SNMPCredentialsInput;
};
export type SetSNMPCredentialsParams = {
  args: SetSNMPCredentialsArgs;
  includeFields?: (
    | "enabled"
    | "canSetEnabled"
    | "canSetCredentials"
    | "v2"
    | "v3"
  )[];
};
export type SetSNMPCredentialsResponse = RPCMethodResult & {
  result?: SetSNMPCredentialsResult;
};
export type SetSNMPCredentialsResult = SNMP;
export type SetSNMPEnabled = RPCRequestBase & {
  /** @enum {string} */
  method: "setSNMPEnabled";
  params: SetSNMPEnabledParams;
} & {
  /**
   * @description discriminator enum property added by openapi-typescript
   * @enum {string}
   */
  method: "setSNMPEnabled";
};
export type SetSNMPEnabledArgs = {
  input: SNMPEnabledInput;
};
export type SetSNMPEnabledParams = {
  args: SetSNMPEnabledArgs;
  includeFields?: (
    | "enabled"
    | "canSetEnabled"
    | "canSetCredentials"
    | "v2"
    | "v3"
  )[];
};
export type SetSNMPEnabledResponse = RPCMethodResult & {
  result?: SetSNMPEnabledResult;
};
export type SetSNMPEnabledResult = SNMP;
/** @description The device's SNMP agent configuration. */
export type SNMP = {
  /**
   * @description Whether communities and v3 users can be changed right now.
   *     Null indicates the integration does not support setting SNMP credentials.
   */
  canSetCredentials?: boolean | null;
  /**
   * @description Whether SNMP can be enabled or disabled right now.
   *     Null indicates the integration does not support enabling or disabling SNMP.
   */
  canSetEnabled?: boolean | null;
  /**
   * @description Whether the SNMP agent is enabled.
   *     Null if the device has no global toggle; see v2.enabled and v3.enabled.
   */
  enabled?: boolean | null;
  /** @description SNMPv1/v2c settings. Null if the device does not support v1/v2c. */
  v2?: SNMPv2 | null;
  /** @description SNMPv3 settings. Null if the device does not support v3. */
  v3?: SNMPv3 | null;
};
/** @description A secret value, such as a community string or passphrase. */
export type SNMPCredential = {
  credentialType: AuthenticationFieldCredentialType;
  /** @description Null if the device does not expose the value. */
  value?: string | null;
};
export type SNMPCredentialInput = {
  /** @description Null keeps the current value. */
  value?: string | null;
};
/** @description SNMP secrets. Served live from the device, never cached. */
export type SNMPCredentials = {
  /** @description Null if read-only v1/v2c access is not configured. */
  v2ReadCommunity?: SNMPCredential | null;
  /** @description Null if read-write v1/v2c access is not configured. */
  v2WriteCommunity?: SNMPCredential | null;
  /** @description Null if the v3 read-only user is not configured. */
  v3ReadUser?: SNMPv3UserCredentials | null;
  /** @description Null if the v3 read-write user is not configured. */
  v3WriteUser?: SNMPv3UserCredentials | null;
};
export type SNMPCredentialsInput = {
  /** @description Null leaves the v1/v2c communities unchanged. */
  v2?: SNMPv2CredentialsInput | null;
  /** @description Null leaves the v3 users unchanged. */
  v3?: SNMPv3UsersInput | null;
};
/** @description Null fields are left unchanged. */
export type SNMPEnabledInput = {
  enabled?: boolean | null;
  v2Enabled?: boolean | null;
  v3Enabled?: boolean | null;
};
export type SNMPv2 = {
  enabled: boolean;
  /** @description Whether a read-only community is configured. */
  readAccess: boolean;
  /** @description Whether a read-write community is configured. */
  writeAccess: boolean;
};
/** @description Replaces the v1/v2c communities. */
export type SNMPv2CredentialsInput = {
  /** @description Null removes read-only access. */
  readCommunity?: SNMPCredentialInput | null;
  /** @description Null removes read-write access. */
  writeCommunity?: SNMPCredentialInput | null;
};
export type SNMPv3 = {
  /** @description The authentication protocols this device supports. */
  authProtocols?:
    | ("MD5" | "SHA" | "SHA224" | "SHA256" | "SHA384" | "SHA512")[]
    | null;
  enabled: boolean;
  /** @description The privacy protocols this device supports. */
  privProtocols?:
    | ("DES" | "TRIPLE_DES" | "AES128" | "AES192" | "AES256")[]
    | null;
  /** @description The user granted read-only access. Null if not configured. */
  readUser?: SNMPv3User | null;
  /** @description The user granted read-write access. Null if not configured. */
  writeUser?: SNMPv3User | null;
};
export type SNMPv3User = {
  /**
   * @description Null indicates no authentication.
   *     - "MD5":
   *
   *     - "SHA":
   *
   *     - "SHA224":
   *
   *     - "SHA256":
   *
   *     - "SHA384":
   *
   *     - "SHA512":
   * @enum {string|null}
   */
  authProtocol?:
    | "MD5"
    | "SHA"
    | "SHA224"
    | "SHA256"
    | "SHA384"
    | "SHA512"
    | null;
  /**
   * @description Null indicates no encryption. Requires authProtocol.
   *     - "DES":
   *
   *     - "TRIPLE_DES":
   *
   *     - "AES128":
   *
   *     - "AES192":
   *
   *     - "AES256":
   * @enum {string|null}
   */
  privProtocol?: "DES" | "TRIPLE_DES" | "AES128" | "AES192" | "AES256" | null;
  username: string;
};
export type SNMPv3UserCredentials = {
  authPassphrase?: SNMPCredential | null;
  privPassphrase?: SNMPCredential | null;
};
export type SNMPv3UserInput = {
  /**
   * @description Null keeps the current value.
   *     Required when authProtocol changes or the user is new.
   */
  authPassphrase?: string | null;
  /**
   * @description Null disables authentication.
   *     - "MD5":
   *
   *     - "SHA":
   *
   *     - "SHA224":
   *
   *     - "SHA256":
   *
   *     - "SHA384":
   *
   *     - "SHA512":
   * @enum {string|null}
   */
  authProtocol?:
    | "MD5"
    | "SHA"
    | "SHA224"
    | "SHA256"
    | "SHA384"
    | "SHA512"
    | null;
  /**
   * @description Null keeps the current value.
   *     Required when privProtocol changes or the user is new.
   */
  privPassphrase?: string | null;
  /**
   * @description Null disables encryption. Requires authProtocol.
   *     - "DES":
   *
   *     - "TRIPLE_DES":
   *
   *     - "AES128":
   *
   *     - "AES192":
   *
   *     - "AES256":
   * @enum {string|null}
   */
  privProtocol?: "DES" | "TRIPLE_DES" | "AES128" | "AES192" | "AES256" | null;
  username: string;
};
/** @description Replaces the v3 users. */
export type SNMPv3UsersInput = {
  /** @description Null removes the read-only user. */
  readUser?: SNMPv3UserInput | null;
  /** @description Null removes the read-write user. */
  writeUser?: SNMPv3UserInput | null;
};
export type Statistics = {
  /** @description System cpu statistics, reported by the device. */
  cpu?: StatisticsCPU | null;
  /** @description Temperature details related to the device's main chip. */
  mainChipTemperature?: ChipTemperature | null;
  /** @description System memory statistics, reported by the device. */
  memory?: StatisticsMemory | null;
  /** @description System power statistics, reported by the device. */
  power?: StatisticsPower | null;
  /**
   * Format: number
   * @description The number of seconds since the device
   *     was last booted.
   */
  uptimeSeconds?: string | null;
};
export type StatisticsCPU = {
  /** @description CPU load percentage. */
  load: number;
};
export type StatisticsMemory = {
  /**
   * Format: number
   * @description The total amount of memory capacity (free and in use),
   *     reported in bytes.
   */
  totalBytes: string;
  /**
   * Format: number
   * @description The total amount of memory currently allocated or used,
   *     reported in bytes.
   */
  usedBytes: string;
};
export type StatisticsPower = {
  /**
   * Format: float
   * @description The total power draw of the device,
   *     in watts.
   */
  powerDrawWatts: number;
};
export type System = {
  brand?: string | null;
  /** @description The name, email or both of who to contact about the device. */
  contactInformation?: string | null;
  model?: string | null;
  serialNumber?: string | null;
};
export type TxPowerRange = {
  /** Format: float */
  dBmMax: number;
  /** Format: float */
  dBmMin?: number | null;
  key: string;
};
export type VLAN = {
  /** @description A detailed description of this VLAN. */
  description?: string | null;
  /**
   * @description A user-friendly title for
   *     this VLAN.
   */
  name?: string | null;
  networkConfiguration?: VLANConfiguration | null;
  /** @description The unique identifier for this VLAN. */
  vid: number;
};
export type VLANConfiguration = {
  /** @description The DHCP configuration of the current VLAN. */
  dhcp?: DHCP | null;
  /** Format: ipv4 */
  gateway?: string | null;
  /** Format: ipv4 */
  netmask?: string | null;
};
export type VLANs = {
  vlans?: VLAN[] | null;
};
export type WifiInfo = {
  /** @description The SSID of the currently connected Wi-Fi network, if applicable. */
  ssid?: string | null;
};
export type methodDispatchAuthenticationPromptResult = {
  /**
   * The unique identifier for this authentication method. This is used when setting authentication values.
   */
  id?: ((args: DispatchAuthenticationPromptArgs) => Promise<string>) | string;
  /**
   * A short description of the authentication method. For example: "Local Network Authentication", "Cloud Authentication", etc...
   * This will be displayed to the user.
   */
  label?:
    | ((args: DispatchAuthenticationPromptArgs) => Promise<string>)
    | string;
  /**
   * Reports the state of this authentication method. If false, one or more of the fields are missing or invalid.
   * There is no way to report the validity of an individual field within the authentication method itself.
   */
  valid?:
    | ((args: DispatchAuthenticationPromptArgs) => Promise<boolean>)
    | boolean;
  /**
   * Flags this authentication method as optional,
   * meaning that the end-user will not be proactively
   * notified when the "valid" field is false.
   */
  optional?:
    | ((args: DispatchAuthenticationPromptArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * A list of authentication fields required for this authentication method. Each field has a type that indicates how the value should be obtained or set.
   */
  fields?:
    | ((
        args: DispatchAuthenticationPromptArgs,
      ) => Promise<AuthenticationField[] | null>)
    | AuthenticationField[]
    | null;
};

export type methodDispatchAuthenticationPrompt = (
  params: DispatchAuthenticationPromptParams,
) => Promise<methodDispatchAuthenticationPromptResult>;
export type methodDispatchFirmwareUpdateResult = {
  version?:
    | ((args: DispatchFirmwareUpdateArgs) => Promise<FirmwareVersion | null>)
    | FirmwareVersion
    | null;

  status?:
    | ((args: DispatchFirmwareUpdateArgs) => Promise<FirmwareStatus>)
    | FirmwareStatus;
};

export type methodDispatchFirmwareUpdate = (
  params: DispatchFirmwareUpdateParams,
) => Promise<methodDispatchFirmwareUpdateResult>;
export type methodDispatchPortPOEAtomicPowerCycleResult =
  DispatchPortPOEAtomicPowerCycleResult;

export type methodDispatchPortPOEAtomicPowerCycle = (
  params: DispatchPortPOEAtomicPowerCycleParams,
) => Promise<methodDispatchPortPOEAtomicPowerCycleResult>;
export type methodDispatchPowerRebootResult = DispatchPowerRebootResult;

export type methodDispatchPowerReboot = (
  params: DispatchPowerRebootParams,
) => Promise<methodDispatchPowerRebootResult>;
export type methodGetAuthenticationResult = {
  /**
   * A list of authentication methods required or
   * available for a user to use.
   */
  methods?:
    | ((args: GetAuthenticationArgs) => Promise<Authentication[] | null>)
    | Authentication[]
    | null;
};

export type methodGetAuthentication = (
  params: GetAuthenticationParams,
) => Promise<methodGetAuthenticationResult>;
export type methodGetFirmwareResult = {
  version?:
    | ((args: GetFirmwareArgs) => Promise<FirmwareVersion | null>)
    | FirmwareVersion
    | null;

  status?:
    | ((args: GetFirmwareArgs) => Promise<FirmwareStatus>)
    | FirmwareStatus;
};

export type methodGetFirmware = (
  params: GetFirmwareParams,
) => Promise<methodGetFirmwareResult>;
export type methodGetMetadataResult = {
  /**
   * Format: uri
   */
  userManualURL?:
    | ((args: GetMetadataArgs) => Promise<string | null>)
    | string
    | null;
  /**
   * Format: uri
   */
  knowledgeBaseURL?:
    | ((args: GetMetadataArgs) => Promise<string | null>)
    | string
    | null;

  dataAcquisition?:
    | ((args: GetMetadataArgs) => Promise<KeyValuePair[] | null>)
    | KeyValuePair[]
    | null;
};

export type methodGetMetadata = (
  params: GetMetadataParams,
) => Promise<methodGetMetadataResult>;
export type methodGetNetworkResult = {
  /**
   * A list of available network interfaces on the device, such as Wi-Fi adapters and Ethernet ports.
   */
  interfaces?:
    | ((args: GetNetworkArgs) => Promise<NetworkInterface[] | null>)
    | NetworkInterface[]
    | null;
};

export type methodGetNetwork = (
  params: GetNetworkParams,
) => Promise<methodGetNetworkResult>;
export type methodGetPoeResult = {
  /**
   * Format: float
   * The wattage budget for POE, across the entire device.
   */
  budgetWatts?: ((args: GetPoeArgs) => Promise<number>) | number;
  /**
   * Format: float
   * The actual wattage being consumed, across the entire device.
   */
  consumedWatts?: ((args: GetPoeArgs) => Promise<number>) | number;
};

export type methodGetPoe = (
  params: GetPoeParams,
) => Promise<methodGetPoeResult>;
export type methodGetPortsResult = {
  ports?: ((args: GetPortsArgs) => Promise<Port[] | null>) | Port[] | null;
};

export type methodGetPorts = (
  params: GetPortsParams,
) => Promise<methodGetPortsResult>;
export type methodGetPowerResult = {
  /**
   * Indicates whether the device supports a reboot action.
   */
  canReboot?:
    | ((args: GetPowerArgs) => Promise<boolean | null>)
    | boolean
    | null;
};

export type methodGetPower = (
  params: GetPowerParams,
) => Promise<methodGetPowerResult>;
export type methodGetSddpResult = {
  enabled?: ((args: GetSddpArgs) => Promise<boolean>) | boolean;
  /**
   * Whether SDDP can be enabled or disabled right now.
   * Null indicates the integration does not support enabling or disabling SDDP.
   */
  canSetEnabled?:
    | ((args: GetSddpArgs) => Promise<boolean | null>)
    | boolean
    | null;
};

export type methodGetSddp = (
  params: GetSddpParams,
) => Promise<methodGetSddpResult>;
export type methodGetSnmpResult = {
  /**
   * Whether the SNMP agent is enabled.
   * Null if the device has no global toggle; see v2.enabled and v3.enabled.
   */
  enabled?: ((args: GetSnmpArgs) => Promise<boolean | null>) | boolean | null;
  /**
   * Whether SNMP can be enabled or disabled right now.
   * Null indicates the integration does not support enabling or disabling SNMP.
   */
  canSetEnabled?:
    | ((args: GetSnmpArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * Whether communities and v3 users can be changed right now.
   * Null indicates the integration does not support setting SNMP credentials.
   */
  canSetCredentials?:
    | ((args: GetSnmpArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * SNMPv1/v2c settings. Null if the device does not support v1/v2c.
   */
  v2?: ((args: GetSnmpArgs) => Promise<SNMPv2 | null>) | SNMPv2 | null;
  /**
   * SNMPv3 settings. Null if the device does not support v3.
   */
  v3?: ((args: GetSnmpArgs) => Promise<SNMPv3 | null>) | SNMPv3 | null;
};

export type methodGetSnmp = (
  params: GetSnmpParams,
) => Promise<methodGetSnmpResult>;
export type methodGetSnmpCredentialsResult = {
  /**
   * Null if read-only v1/v2c access is not configured.
   */
  v2ReadCommunity?:
    | ((args: GetSnmpCredentialsArgs) => Promise<SNMPCredential | null>)
    | SNMPCredential
    | null;
  /**
   * Null if read-write v1/v2c access is not configured.
   */
  v2WriteCommunity?:
    | ((args: GetSnmpCredentialsArgs) => Promise<SNMPCredential | null>)
    | SNMPCredential
    | null;
  /**
   * Null if the v3 read-only user is not configured.
   */
  v3ReadUser?:
    | ((args: GetSnmpCredentialsArgs) => Promise<SNMPv3UserCredentials | null>)
    | SNMPv3UserCredentials
    | null;
  /**
   * Null if the v3 read-write user is not configured.
   */
  v3WriteUser?:
    | ((args: GetSnmpCredentialsArgs) => Promise<SNMPv3UserCredentials | null>)
    | SNMPv3UserCredentials
    | null;
};

export type methodGetSnmpCredentials = (
  params: GetSnmpCredentialsParams,
) => Promise<methodGetSnmpCredentialsResult>;
export type methodGetStatisticsResult = {
  /**
   * Format: number
   * The number of seconds since the device
   * was last booted.
   */
  uptimeSeconds?:
    | ((args: GetStatisticsArgs) => Promise<string | null>)
    | string
    | null;
  /**
   * Temperature details related to the device's main chip.
   */
  mainChipTemperature?:
    | ((args: GetStatisticsArgs) => Promise<ChipTemperature | null>)
    | ChipTemperature
    | null;
  /**
   * System memory statistics, reported by the device.
   */
  memory?:
    | ((args: GetStatisticsArgs) => Promise<StatisticsMemory | null>)
    | StatisticsMemory
    | null;
  /**
   * System cpu statistics, reported by the device.
   */
  cpu?:
    | ((args: GetStatisticsArgs) => Promise<StatisticsCPU | null>)
    | StatisticsCPU
    | null;
  /**
   * System power statistics, reported by the device.
   */
  power?:
    | ((args: GetStatisticsArgs) => Promise<StatisticsPower | null>)
    | StatisticsPower
    | null;
};

export type methodGetStatistics = (
  params: GetStatisticsParams,
) => Promise<methodGetStatisticsResult>;
export type methodGetSystemResult = {
  model?: ((args: GetSystemArgs) => Promise<string | null>) | string | null;

  brand?: ((args: GetSystemArgs) => Promise<string | null>) | string | null;

  serialNumber?:
    | ((args: GetSystemArgs) => Promise<string | null>)
    | string
    | null;
  /**
   * The name, email or both of who to contact about the device.
   */
  contactInformation?:
    | ((args: GetSystemArgs) => Promise<string | null>)
    | string
    | null;
};

export type methodGetSystem = (
  params: GetSystemParams,
) => Promise<methodGetSystemResult>;
export type methodGetVlansResult = {
  vlans?: ((args: GetVlansArgs) => Promise<VLAN[] | null>) | VLAN[] | null;
};

export type methodGetVlans = (
  params: GetVlansParams,
) => Promise<methodGetVlansResult>;
export type methodGetWirelessNetworksResult = {
  ssids?:
    | ((args: GetWirelessNetworksArgs) => Promise<AccessPointSSID[] | null>)
    | AccessPointSSID[]
    | null;
};

export type methodGetWirelessNetworks = (
  params: GetWirelessNetworksParams,
) => Promise<methodGetWirelessNetworksResult>;
export type methodGetWirelessRadiosResult = {
  radios?:
    | ((args: GetWirelessRadiosArgs) => Promise<AccessPointRadio[] | null>)
    | AccessPointRadio[]
    | null;
};

export type methodGetWirelessRadios = (
  params: GetWirelessRadiosParams,
) => Promise<methodGetWirelessRadiosResult>;
export type methodSetAuthenticationResult = {
  /**
   * The unique identifier for this authentication method. This is used when setting authentication values.
   */
  id?: ((args: SetAuthenticationArgs) => Promise<string>) | string;
  /**
   * A short description of the authentication method. For example: "Local Network Authentication", "Cloud Authentication", etc...
   * This will be displayed to the user.
   */
  label?: ((args: SetAuthenticationArgs) => Promise<string>) | string;
  /**
   * Reports the state of this authentication method. If false, one or more of the fields are missing or invalid.
   * There is no way to report the validity of an individual field within the authentication method itself.
   */
  valid?: ((args: SetAuthenticationArgs) => Promise<boolean>) | boolean;
  /**
   * Flags this authentication method as optional,
   * meaning that the end-user will not be proactively
   * notified when the "valid" field is false.
   */
  optional?:
    | ((args: SetAuthenticationArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * A list of authentication fields required for this authentication method. Each field has a type that indicates how the value should be obtained or set.
   */
  fields?:
    | ((args: SetAuthenticationArgs) => Promise<AuthenticationField[] | null>)
    | AuthenticationField[]
    | null;
};

export type methodSetAuthentication = (
  params: SetAuthenticationParams,
) => Promise<methodSetAuthenticationResult>;
export type methodSetNetworkConfigResult = {
  /**
   * A list of available network interfaces on the device, such as Wi-Fi adapters and Ethernet ports.
   */
  interfaces?:
    | ((args: SetNetworkConfigArgs) => Promise<NetworkInterface[] | null>)
    | NetworkInterface[]
    | null;
};

export type methodSetNetworkConfig = (
  params: SetNetworkConfigParams,
) => Promise<methodSetNetworkConfigResult>;
export type methodSetPortLabelsResult = SetPortLabelsResult;

export type methodSetPortLabels = (
  params: SetPortLabelsParams,
) => Promise<methodSetPortLabelsResult>;
export type methodSetPortPOEEnabledResult = SetPortPOEEnabledResult;

export type methodSetPortPOEEnabled = (
  params: SetPortPOEEnabledParams,
) => Promise<methodSetPortPOEEnabledResult>;
export type methodSetSDDPEnabledResult = {
  enabled?: ((args: SetSDDPEnabledArgs) => Promise<boolean>) | boolean;
  /**
   * Whether SDDP can be enabled or disabled right now.
   * Null indicates the integration does not support enabling or disabling SDDP.
   */
  canSetEnabled?:
    | ((args: SetSDDPEnabledArgs) => Promise<boolean | null>)
    | boolean
    | null;
};

export type methodSetSDDPEnabled = (
  params: SetSDDPEnabledParams,
) => Promise<methodSetSDDPEnabledResult>;
export type methodSetSNMPCredentialsResult = {
  /**
   * Whether the SNMP agent is enabled.
   * Null if the device has no global toggle; see v2.enabled and v3.enabled.
   */
  enabled?:
    | ((args: SetSNMPCredentialsArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * Whether SNMP can be enabled or disabled right now.
   * Null indicates the integration does not support enabling or disabling SNMP.
   */
  canSetEnabled?:
    | ((args: SetSNMPCredentialsArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * Whether communities and v3 users can be changed right now.
   * Null indicates the integration does not support setting SNMP credentials.
   */
  canSetCredentials?:
    | ((args: SetSNMPCredentialsArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * SNMPv1/v2c settings. Null if the device does not support v1/v2c.
   */
  v2?:
    | ((args: SetSNMPCredentialsArgs) => Promise<SNMPv2 | null>)
    | SNMPv2
    | null;
  /**
   * SNMPv3 settings. Null if the device does not support v3.
   */
  v3?:
    | ((args: SetSNMPCredentialsArgs) => Promise<SNMPv3 | null>)
    | SNMPv3
    | null;
};

export type methodSetSNMPCredentials = (
  params: SetSNMPCredentialsParams,
) => Promise<methodSetSNMPCredentialsResult>;
export type methodSetSNMPEnabledResult = {
  /**
   * Whether the SNMP agent is enabled.
   * Null if the device has no global toggle; see v2.enabled and v3.enabled.
   */
  enabled?:
    | ((args: SetSNMPEnabledArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * Whether SNMP can be enabled or disabled right now.
   * Null indicates the integration does not support enabling or disabling SNMP.
   */
  canSetEnabled?:
    | ((args: SetSNMPEnabledArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * Whether communities and v3 users can be changed right now.
   * Null indicates the integration does not support setting SNMP credentials.
   */
  canSetCredentials?:
    | ((args: SetSNMPEnabledArgs) => Promise<boolean | null>)
    | boolean
    | null;
  /**
   * SNMPv1/v2c settings. Null if the device does not support v1/v2c.
   */
  v2?: ((args: SetSNMPEnabledArgs) => Promise<SNMPv2 | null>) | SNMPv2 | null;
  /**
   * SNMPv3 settings. Null if the device does not support v3.
   */
  v3?: ((args: SetSNMPEnabledArgs) => Promise<SNMPv3 | null>) | SNMPv3 | null;
};

export type methodSetSNMPEnabled = (
  params: SetSNMPEnabledParams,
) => Promise<methodSetSNMPEnabledResult>;

export type Handler = {
  dispatchAuthenticationPrompt?: methodDispatchAuthenticationPrompt;

  dispatchFirmwareUpdate?: methodDispatchFirmwareUpdate;
  /**
   * Atomically power cycle the specified POE port.
   * An integration communicates its support for this method
   * via the PortPOE.canAtomicPowerCycle field.
   *
   * This method dispatches the power cycle, and immediately
   * returns, without waiting for the device to signal
   * the cycle has completed.
   */
  dispatchPortPOEAtomicPowerCycle?: methodDispatchPortPOEAtomicPowerCycle;
  /**
   * Dispatch a device reboot. The integration should NOT wait until the reboot has completed.
   * The resulting boolean reflects whether the reboot was dispatched.
   */
  dispatchPowerReboot?: methodDispatchPowerReboot;
  /**
   * Authentication methods supported by the integration.
   */
  getAuthentication?: methodGetAuthentication;
  /**
   * Firmware metadata reported by the device.
   */
  getFirmware?: methodGetFirmware;

  getMetadata?: methodGetMetadata;

  getNetwork?: methodGetNetwork;

  getPoe?: methodGetPoe;

  getPorts?: methodGetPorts;

  getPower?: methodGetPower;

  getSddp?: methodGetSddp;

  getSnmp?: methodGetSnmp;

  getSnmpCredentials?: methodGetSnmpCredentials;

  getStatistics?: methodGetStatistics;

  getSystem?: methodGetSystem;

  getVlans?: methodGetVlans;

  getWirelessNetworks?: methodGetWirelessNetworks;

  getWirelessRadios?: methodGetWirelessRadios;

  setAuthentication?: methodSetAuthentication;

  setNetworkConfig?: methodSetNetworkConfig;

  setPortLabels?: methodSetPortLabels;
  /**
   * Used to enable or disable POE on the specified port.
   * Support for this method is communicated via the
   * PortPOE.canSetEnabled field.
   */
  setPortPOEEnabled?: methodSetPortPOEEnabled;

  setSDDPEnabled?: methodSetSDDPEnabled;

  setSNMPCredentials?: methodSetSNMPCredentials;

  setSNMPEnabled?: methodSetSNMPEnabled;
};

//@ts-ignore
import { serveRpc as ovrcServeRpc } from "ovrc:rpc";

export async function serveRpc(handler: Handler) {
  await ovrcServeRpc(handler);
}
