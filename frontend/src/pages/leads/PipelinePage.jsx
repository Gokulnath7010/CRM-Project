import {
    useEffect,
    useState,
} from "react";

import {

    DragDropContext,

    Droppable,

    Draggable,

} from "@hello-pangea/dnd";

import api from "../../api/axios";

import "../../styles/PipelinePage.css";

const stages = [

    "NEW",

    "QUALIFIED",

    "PROPOSAL",

    "NEGOTIATION",

    "WON",

    "LOST",
];

function PipelinePage() {

    const [leads, setLeads] =
        useState([]);

    useEffect(() => {

        fetchLeads();

    }, []);

    const fetchLeads = async () => {

        try {

            const response =
                await api.get(
                    "/leads/"
                );

            setLeads(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const onDragEnd =
        async (result) => {

        const {
            destination,
            draggableId,
        } = result;

        if (!destination) return;

        const newStage =
            destination.droppableId;

        try {

            await api.patch(

                `/leads/${draggableId}/`,

                {
                    stage: newStage,
                }
            );

            setLeads((prev) =>

                prev.map((lead) =>

                    lead.id === draggableId

                    ? {

                        ...lead,

                        stage: newStage,
                    }

                    : lead
                )
            );

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="pipeline-page">

            <div className="pipeline-header">

                <h1>
                    Sales Pipeline
                </h1>

                <p>
                    Drag and manage
                    leads across stages
                </p>

            </div>

            <DragDropContext
                onDragEnd={onDragEnd}
            >

                <div className="pipeline-board">

                    {

                        stages.map((stage) => {

                            const stageLeads =

                                leads.filter(

                                    (lead) =>

                                        lead.stage === stage
                                );

                            return (

                                <Droppable

                                    droppableId={stage}

                                    key={stage}
                                >

                                    {(provided) => (

                                        <div

                                            className="pipeline-column"

                                            ref={
                                                provided.innerRef
                                            }

                                            {...provided.droppableProps}
                                        >

                                            <div className="pipeline-column-header">

                                                <h2>
                                                    {stage}
                                                </h2>

                                                <span>

                                                    {
                                                        stageLeads.length
                                                    }

                                                </span>

                                            </div>

                                            <div className="pipeline-cards">

                                                {

                                                    stageLeads.map(

                                                        (
                                                            lead,
                                                            index
                                                        ) => (

                                                            <Draggable

                                                                key={lead.id}

                                                                draggableId={lead.id}

                                                                index={index}
                                                            >

                                                                {(provided) => (

                                                                    <div

                                                                        className="pipeline-card"

                                                                        ref={
                                                                            provided.innerRef
                                                                        }

                                                                        {...provided.draggableProps}

                                                                        {...provided.dragHandleProps}
                                                                    >

                                                                        <div className="pipeline-avatar">

                                                                            {

                                                                                lead.name?.charAt(0)
                                                                            }

                                                                        </div>

                                                                        <h3>
                                                                            {lead.name}
                                                                        </h3>

                                                                        <p>
                                                                            {lead.company}
                                                                        </p>

                                                                        <div className="pipeline-meta">

                                                                            <span>

                                                                                {lead.status}

                                                                            </span>

                                                                            <strong>

                                                                                ₹

                                                                                {

                                                                                    Number(
                                                                                        lead.deal_value
                                                                                    ).toLocaleString()
                                                                                }

                                                                            </strong>

                                                                        </div>

                                                                    </div>
                                                                )}

                                                            </Draggable>
                                                        )
                                                    )
                                                }

                                                {
                                                    provided.placeholder
                                                }

                                            </div>

                                        </div>
                                    )}

                                </Droppable>
                            );
                        })
                    }

                </div>

            </DragDropContext>

        </div>
    );
}

export default PipelinePage;