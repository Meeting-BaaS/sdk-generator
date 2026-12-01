import type {
  BotParam2,
  BotParam3,
  BotsWithMetadataParams,
  Calendar,
  CreateCalendarParams,
  CreateCalendarResponse,
  CreateConnectionRequest,
  DeleteResponse,
  Event,
  GetMeetingDataParams,
  JoinRequest,
  JoinResponse,
  LeaveResponse,
  ListEventResponse,
  ListEventsParams,
  ListRawCalendarsParams,
  ListRawCalendarsResponse,
  ListRecentBotsResponse,
  Metadata,
  PatchBotParams,
  ResyncAllCalendarsParams,
  ResyncAllCalendarsResponse,
  RetranscribeBody,
  ScheduleRecordEventParams,
  ScreenshotsList,
  UnscheduleRecordEventParams,
  UpdateCalendarParams,
  ZoomOAuthConnectionResponse
} from "../generated/v1/schema"
import type {
  BatchCreateBotResponseDataItem,
  BatchCreateBotResponseErrorsItem,
  BatchCreateBotsRequestBodyInput,
  BatchCreateScheduledBotResponseDataItem,
  BatchCreateScheduledBotResponseErrorsItem,
  BatchCreateScheduledBotsRequestBodyInput,
  CreateBotRequestBodyInput,
  CreateBotResponseData,
  CreateCalendarBotRequestBodyInput,
  CreateCalendarBotResponseDataItem,
  CreateCalendarBotResponseErrorsItem,
  CreateCalendarConnectionRequestBodyInput,
  CreateCalendarConnectionResponseData,
  CreateMeetLogin201Data,
  CreateMeetLoginBody,
  CreateMeetWorkspace201Data,
  CreateMeetWorkspaceBody,
  CreateScheduledBotRequestBodyInput,
  CreateScheduledBotResponseData,
  CreateTeamsLogin201Data,
  CreateTeamsLoginBody,
  CreateTeamsWorkspace201Data,
  CreateTeamsWorkspaceBody,
  CreateZoomCredential201Data,
  CreateZoomCredentialBody,
  DeleteBotDataResponseData,
  DeleteCalendarBotResponseDataItem,
  DeleteCalendarBotResponseErrorsItem,
  DeleteCalendarConnectionResponseData,
  DeleteMeetLogin200Data,
  DeleteMeetWorkspace200Data,
  DeleteScheduledBotResponseData,
  DeleteStorageConfig200Data,
  DeleteTeamsLogin200Data,
  DeleteTeamsWorkspace200Data,
  DeleteZoomCredential200Data,
  GetBotDetailsResponseData,
  GetBotStatusResponseData,
  GetCalendarDetailsResponseData,
  GetEventDetailsResponseData,
  GetMeetLogin200Data,
  GetMeetLoginUtilization200Data,
  GetMeetWorkspace200Data,
  GetScheduledBotResponseData,
  GetStorageConfig200Data,
  GetTeamsLogin200Data,
  GetTeamsLoginUtilization200Data,
  GetTeamsWorkspace200Data,
  GetZoomCredential200Data,
  LeaveBotResponseData,
  ListBotsParams,
  ListCalendarsParams,
  ListEventSeriesParams,
  ListEventsParams as ListEventsParamsV2,
  ListMeetLogins200DataItem,
  ListMeetLoginsParams,
  ListMeetWorkspaces200DataItem,
  ListMeetWorkspacesParams,
  ListRawCalendarsRequestBodyInput,
  ListRawCalendarsResponseDataItem,
  ListScheduledBotsParams,
  ListTeamsLogins200DataItem,
  ListTeamsLoginsParams,
  ListTeamsWorkspaces200DataItem,
  ListTeamsWorkspacesParams,
  ListZoomCredentials200DataItem,
  ListZoomCredentialsParams,
  PauseBotRecording200Data,
  PauseBotRecordingBody,
  ResendFinalWebhookResponseData,
  ResubscribeCalendarResponseData,
  ResumeBotRecording200Data,
  ResumeBotRecordingBody,
  RetranscribeBot200Data,
  RetranscribeBotBody,
  RetryCallbackRequestBodyInput,
  RetryCallbackResponseData,
  SendChatMessage200Data,
  SendChatMessageBody,
  SetStorageConfig200Data,
  SetStorageConfigBody,
  SyncCalendarResponseData,
  TestStorageConfig200Data,
  UpdateBotConfig200Data,
  UpdateBotConfigBody,
  UpdateCalendarBotRequestBodyInput,
  UpdateCalendarBotResponseDataItem,
  UpdateCalendarBotResponseErrorsItem,
  UpdateCalendarConnectionRequestBodyInput,
  UpdateCalendarConnectionResponseData,
  UpdateMeetLogin200Data,
  UpdateMeetLoginBody,
  UpdateMeetWorkspace200Data,
  UpdateMeetWorkspaceBody,
  UpdateScheduledBotRequestBodyInput,
  UpdateScheduledBotResponseData,
  UpdateTeamsLogin200Data,
  UpdateTeamsLoginBody,
  UpdateTeamsWorkspace200Data,
  UpdateTeamsWorkspaceBody,
  UpdateZoomCredential200Data,
  UpdateZoomCredentialBody,
  VerifyMeetWorkspace200Data
} from "../generated/v2/schema"
import type { ApiResponse, ApiResponseV2, BatchApiResponseV2, ListApiResponseV2 } from "./api"

/**
 * Configuration for the BaasClient
 */
export interface BaasClientConfig {
  /**
   * Meeting BaaS API key. Get your API key from https://meetingbaas.com/
   */
  api_key: string
  /**
   * API version to use
   * - "v1": Meeting BaaS v1 API (default, for backward compatibility)
   * - "v2": Meeting BaaS v2 API
   * @default "v1"
   */
  api_version?: "v1" | "v2"
  /**
   * Base URL for the API
   * This is an internal parameter and should not be accessed directly
   * @default "https://api.meetingbaas.com"
   */
  base_url?: string
  /**
   * Timeout for the API requests. Default is 30 seconds.
   * Some requests may take longer, so we recommend setting a longer timeout if you notice timeouts.
   * @default 30000
   */
  timeout?: number
}

/**
 * Base configuration for v1 client
 */
export interface BaasClientConfigV1 extends Omit<BaasClientConfig, "api_version"> {
  api_version?: "v1"
}

/**
 * Base configuration for v2 client
 */
export interface BaasClientConfigV2 extends Omit<BaasClientConfig, "api_version"> {
  api_version: "v2"
}

/**
 * v1 Client methods interface
 * These methods use wrapped responses (ApiResponse<T>)
 */
export interface BaasClientV1Methods {
  joinMeeting(params: JoinRequest): Promise<ApiResponse<JoinResponse>>
  leaveMeeting(params: { uuid: string }): Promise<ApiResponse<LeaveResponse>>
  getMeetingData(params: GetMeetingDataParams): Promise<ApiResponse<Metadata>>
  deleteBotData(params: { uuid: string }): Promise<ApiResponse<DeleteResponse>>
  listBots(params?: BotsWithMetadataParams): Promise<ApiResponse<ListRecentBotsResponse>>
  retranscribeBot(params: RetranscribeBody): Promise<ApiResponse<void>>
  getScreenshots(params: { uuid: string }): Promise<ApiResponse<ScreenshotsList>>
  createCalendar(params: CreateCalendarParams): Promise<ApiResponse<CreateCalendarResponse>>
  listCalendars(): Promise<ApiResponse<Calendar[]>>
  getCalendar(params: { uuid: string }): Promise<ApiResponse<Calendar>>
  updateCalendar(params: {
    uuid: string
    body: UpdateCalendarParams
  }): Promise<ApiResponse<CreateCalendarResponse>>
  deleteCalendar(params: { uuid: string }): Promise<ApiResponse<void>>
  getCalendarEvent(params: { uuid: string }): Promise<ApiResponse<Event>>
  scheduleCalendarRecordEvent(params: {
    uuid: string
    body: BotParam2
    query?: ScheduleRecordEventParams
  }): Promise<ApiResponse<Event[]>>
  unscheduleCalendarRecordEvent(params: {
    uuid: string
    query?: UnscheduleRecordEventParams
  }): Promise<ApiResponse<Event[]>>
  patchBot(params: {
    uuid: string
    body: BotParam3
    query?: PatchBotParams
  }): Promise<ApiResponse<Event[]>>
  listCalendarEvents(query: ListEventsParams): Promise<ApiResponse<ListEventResponse>>
  getWebhookDocumentation(): Promise<ApiResponse<unknown>>
  getBotWebhookDocumentation(): Promise<ApiResponse<unknown>>
  getCalendarWebhookDocumentation(): Promise<ApiResponse<unknown>>
  resyncAllCalendars(
    query?: ResyncAllCalendarsParams
  ): Promise<ApiResponse<ResyncAllCalendarsResponse>>
  listRawCalendars(params: ListRawCalendarsParams): Promise<ApiResponse<ListRawCalendarsResponse>>
  listZoomOauthConnections(): Promise<ApiResponse<ZoomOAuthConnectionResponse[]>>
  createZoomOauthConnection(
    params: CreateConnectionRequest
  ): Promise<ApiResponse<undefined | ZoomOAuthConnectionResponse>>
  getZoomOauthConnection(params: {
    uuid: string
  }): Promise<ApiResponse<ZoomOAuthConnectionResponse>>
  deleteZoomOauthConnection(params: { uuid: string }): Promise<ApiResponse<void>>
  getApiKey(): string
  getBaseUrl(): string
}

/**
 * v2 Client methods interface
 * These methods use pass-through responses (ApiResponseV2<T>)
 */
export interface BaasClientV2Methods {
  createBot(params: CreateBotRequestBodyInput): Promise<ApiResponseV2<CreateBotResponseData>>
  batchCreateBots(
    params: BatchCreateBotsRequestBodyInput
  ): Promise<BatchApiResponseV2<BatchCreateBotResponseDataItem, BatchCreateBotResponseErrorsItem>>
  listBots(params?: ListBotsParams): Promise<ListApiResponseV2<ListBotsResponseDataItem>>
  getBotDetails(params: { bot_id: string }): Promise<ApiResponseV2<GetBotDetailsResponseData>>
  getBotStatus(params: { bot_id: string }): Promise<ApiResponseV2<GetBotStatusResponseData>>
  getBotScreenshots(params: {
    bot_id: string
    limit?: number
    cursor?: string | null
  }): Promise<ListApiResponseV2<GetBotScreenshotsResponseDataItem>>
  leaveBot(params: { bot_id: string }): Promise<ApiResponseV2<LeaveBotResponseData>>
  deleteBotData(params: {
    bot_id: string
    delete_from_provider?: boolean
  }): Promise<ApiResponseV2<DeleteBotDataResponseData>>
  resendFinalWebhook(params: {
    bot_id: string
  }): Promise<ApiResponseV2<ResendFinalWebhookResponseData>>
  retryCallback(params: {
    bot_id: string
    callbackConfig?: RetryCallbackRequestBodyInput
  }): Promise<ApiResponseV2<RetryCallbackResponseData>>
  retranscribeBot(params: {
    bot_id: string
    body?: RetranscribeBotBody
  }): Promise<ApiResponseV2<RetranscribeBot200Data>>
  updateBotConfig(params: {
    bot_id: string
    body: UpdateBotConfigBody
  }): Promise<ApiResponseV2<UpdateBotConfig200Data>>
  sendChatMessage(params: {
    bot_id: string
    body: SendChatMessageBody
  }): Promise<ApiResponseV2<SendChatMessage200Data>>
  pauseBotRecording(params: {
    bot_id: string
    body?: PauseBotRecordingBody
  }): Promise<ApiResponseV2<PauseBotRecording200Data>>
  resumeBotRecording(params: {
    bot_id: string
    body?: ResumeBotRecordingBody
  }): Promise<ApiResponseV2<ResumeBotRecording200Data>>
  createScheduledBot(
    params: CreateScheduledBotRequestBodyInput
  ): Promise<ApiResponseV2<CreateScheduledBotResponseData>>
  batchCreateScheduledBots(
    params: BatchCreateScheduledBotsRequestBodyInput
  ): Promise<
    BatchApiResponseV2<
      BatchCreateScheduledBotResponseDataItem,
      BatchCreateScheduledBotResponseErrorsItem
    >
  >
  listScheduledBots(
    params?: ListScheduledBotsParams
  ): Promise<ListApiResponseV2<ListScheduledBotsResponseDataItem>>
  getScheduledBot(params: { bot_id: string }): Promise<ApiResponseV2<GetScheduledBotResponseData>>
  updateScheduledBot(params: {
    bot_id: string
    body: UpdateScheduledBotRequestBodyInput
  }): Promise<ApiResponseV2<UpdateScheduledBotResponseData>>
  deleteScheduledBot(params: {
    bot_id: string
  }): Promise<ApiResponseV2<DeleteScheduledBotResponseData>>
  listRawCalendars(
    params: ListRawCalendarsRequestBodyInput
  ): Promise<ApiResponseV2<ListRawCalendarsResponseDataItem[]>>
  createCalendarConnection(
    params: CreateCalendarConnectionRequestBodyInput
  ): Promise<ApiResponseV2<CreateCalendarConnectionResponseData>>
  listCalendars(
    params?: ListCalendarsParams
  ): Promise<ListApiResponseV2<ListCalendarsResponseDataItem>>
  getCalendarDetails(params: {
    calendar_id: string
  }): Promise<ApiResponseV2<GetCalendarDetailsResponseData>>
  updateCalendarConnection(params: {
    calendar_id: string
    body: UpdateCalendarConnectionRequestBodyInput
  }): Promise<ApiResponseV2<UpdateCalendarConnectionResponseData>>
  deleteCalendarConnection(params: {
    calendar_id: string
  }): Promise<ApiResponseV2<DeleteCalendarConnectionResponseData>>
  syncCalendar(params: { calendar_id: string }): Promise<ApiResponseV2<SyncCalendarResponseData>>
  resubscribeCalendar(params: {
    calendar_id: string
  }): Promise<ApiResponseV2<ResubscribeCalendarResponseData>>
  listEvents(params: {
    calendar_id: string
    query?: ListEventsParamsV2
  }): Promise<ListApiResponseV2<ListEventsResponseDataItem>>
  listEventSeries(params: {
    calendar_id: string
    query?: ListEventSeriesParams
  }): Promise<ListApiResponseV2<ListEventSeriesResponseDataItem>>
  getEventDetails(params: {
    calendar_id: string
    event_id: string
  }): Promise<ApiResponseV2<GetEventDetailsResponseData>>
  createCalendarBot(params: {
    calendar_id: string
    body: CreateCalendarBotRequestBodyInput
  }): Promise<
    BatchApiResponseV2<CreateCalendarBotResponseDataItem, CreateCalendarBotResponseErrorsItem>
  >
  updateCalendarBot(params: {
    calendar_id: string
    event_id: string
    body: UpdateCalendarBotRequestBodyInput
  }): Promise<
    BatchApiResponseV2<UpdateCalendarBotResponseDataItem, UpdateCalendarBotResponseErrorsItem>
  >
  deleteCalendarBot(params: {
    calendar_id: string
    event_id: string
  }): Promise<
    BatchApiResponseV2<DeleteCalendarBotResponseDataItem, DeleteCalendarBotResponseErrorsItem>
  >
  createMeetWorkspace(
    params: CreateMeetWorkspaceBody
  ): Promise<ApiResponseV2<CreateMeetWorkspace201Data>>
  listMeetWorkspaces(
    params?: ListMeetWorkspacesParams
  ): Promise<ApiResponseV2<ListMeetWorkspaces200DataItem[]>>
  getMeetWorkspace(params: {
    workspace_id: string
  }): Promise<ApiResponseV2<GetMeetWorkspace200Data>>
  updateMeetWorkspace(params: {
    workspace_id: string
    body: UpdateMeetWorkspaceBody
  }): Promise<ApiResponseV2<UpdateMeetWorkspace200Data>>
  deleteMeetWorkspace(params: {
    workspace_id: string
  }): Promise<ApiResponseV2<DeleteMeetWorkspace200Data>>
  verifyMeetWorkspace(params: {
    workspace_id: string
  }): Promise<ApiResponseV2<VerifyMeetWorkspace200Data>>
  createMeetLogin(params: CreateMeetLoginBody): Promise<ApiResponseV2<CreateMeetLogin201Data>>
  listMeetLogins(params?: ListMeetLoginsParams): Promise<ApiResponseV2<ListMeetLogins200DataItem[]>>
  getMeetLoginUtilization(): Promise<ApiResponseV2<GetMeetLoginUtilization200Data>>
  getMeetLogin(params: { credential_id: string }): Promise<ApiResponseV2<GetMeetLogin200Data>>
  updateMeetLogin(params: {
    credential_id: string
    body: UpdateMeetLoginBody
  }): Promise<ApiResponseV2<UpdateMeetLogin200Data>>
  deleteMeetLogin(params: { credential_id: string }): Promise<ApiResponseV2<DeleteMeetLogin200Data>>
  createTeamsWorkspace(
    params: CreateTeamsWorkspaceBody
  ): Promise<ApiResponseV2<CreateTeamsWorkspace201Data>>
  listTeamsWorkspaces(
    params?: ListTeamsWorkspacesParams
  ): Promise<ApiResponseV2<ListTeamsWorkspaces200DataItem[]>>
  getTeamsWorkspace(params: {
    workspace_id: string
  }): Promise<ApiResponseV2<GetTeamsWorkspace200Data>>
  updateTeamsWorkspace(params: {
    workspace_id: string
    body: UpdateTeamsWorkspaceBody
  }): Promise<ApiResponseV2<UpdateTeamsWorkspace200Data>>
  deleteTeamsWorkspace(params: {
    workspace_id: string
  }): Promise<ApiResponseV2<DeleteTeamsWorkspace200Data>>
  createTeamsLogin(params: CreateTeamsLoginBody): Promise<ApiResponseV2<CreateTeamsLogin201Data>>
  listTeamsLogins(
    params?: ListTeamsLoginsParams
  ): Promise<ApiResponseV2<ListTeamsLogins200DataItem[]>>
  getTeamsLoginUtilization(): Promise<ApiResponseV2<GetTeamsLoginUtilization200Data>>
  getTeamsLogin(params: { credential_id: string }): Promise<ApiResponseV2<GetTeamsLogin200Data>>
  updateTeamsLogin(params: {
    credential_id: string
    body: UpdateTeamsLoginBody
  }): Promise<ApiResponseV2<UpdateTeamsLogin200Data>>
  deleteTeamsLogin(params: {
    credential_id: string
  }): Promise<ApiResponseV2<DeleteTeamsLogin200Data>>
  createZoomCredential(
    params: CreateZoomCredentialBody
  ): Promise<ApiResponseV2<CreateZoomCredential201Data>>
  listZoomCredentials(
    params?: ListZoomCredentialsParams
  ): Promise<ApiResponseV2<ListZoomCredentials200DataItem[]>>
  getZoomCredential(params: { id: string }): Promise<ApiResponseV2<GetZoomCredential200Data>>
  updateZoomCredential(params: {
    id: string
    body: UpdateZoomCredentialBody
  }): Promise<ApiResponseV2<UpdateZoomCredential200Data>>
  deleteZoomCredential(params: { id: string }): Promise<ApiResponseV2<DeleteZoomCredential200Data>>
  getStorageConfig(): Promise<ApiResponseV2<GetStorageConfig200Data>>
  setStorageConfig(params: SetStorageConfigBody): Promise<ApiResponseV2<SetStorageConfig200Data>>
  deleteStorageConfig(): Promise<ApiResponseV2<DeleteStorageConfig200Data>>
  testStorageConfig(): Promise<ApiResponseV2<TestStorageConfig200Data>>
  getApiKey(): string
  getBaseUrl(): string
}
