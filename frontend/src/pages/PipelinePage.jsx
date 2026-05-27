import { useEffect, useState } from "react";

import {
    DragDropContext,
    Droppable,
    Draggable,
} from "@hello-pangea/dnd";

import api from "../api/axios";

import "../styles/PipelinePage.css";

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
                    "leads/"
                );

            setLeads(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const columns = {

        NEW: "New",

        QUALIFIED: "Qualified",

        PROPOSAL: "Proposal",

        NEGOTIATION: "Negotiation",

        WON: "Won",

        LOST: "Lost",
    };

    const onDragEnd = async (
        result
    ) => {

        if (!result.destination)
            return;

        const leadId =
            result.draggableId;

        const newStage =
            result.destination
                .droppableId;

        const lead = leads.find(
            (item) =>
                item.id === leadId
        );

        if (!lead) return;

        try {

            await api.put(

                `leads/${leadId}/`,

                {

                    ...lead,

                    stage: newStage,
                }
            );

            fetchLeads();

        } catch (error) {

            console.log(error);
        }
    };

    return (

            <div className="pipeline-main">

                

                <div className="pipeline-content">

                    <div className="pipeline-header">

                        <h1>
                            Sales Pipeline
                        </h1>

                    </div>

                    <DragDropContext
                        onDragEnd={onDragEnd}
                    >

                        <div className="pipeline-board">

                            {
                                Object.entries(
                                    columns
                                ).map(

                                    ([stage, title]) => (

                                        <Droppable
                                            droppableId={stage}
                                            key={stage}
                                        >

                                            {(provided) => (

                                                <div
                                                    ref={
                                                        provided.innerRef
                                                    }

                                                    {...provided.droppableProps}

                                                    className="pipeline-column"
                                                >

                                                    <h2>
                                                        {title}
                                                    </h2>

                                                    <div className="pipeline-cards">

                                                        {
                                                            leads
                                                                .filter(
                                                                    (lead) =>
                                                                        lead.stage === stage
                                                                )
                                                                .map(

                                                                    (
                                                                        lead,
                                                                        index
                                                                    ) => (

                                                                        <Draggable
                                                                            draggableId={lead.id}
                                                                            index={index}
                                                                            key={lead.id}
                                                                        >

                                                                            {(provided) => (

                                                                                <div
                                                                                    ref={provided.innerRef}

                                                                                    {...provided.draggableProps}

                                                                                    {...provided.dragHandleProps}

                                                                                    className="pipeline-card"

                                                                                    style={provided.draggableProps.style}
                                                                                >

                                                                                    <div className="pipeline-card-top">

                                                                                        <div className="pipeline-avatar">

                                                                                            {
                                                                                                lead.name
                                                                                                    ?.charAt(0)
                                                                                            }

                                                                                        </div>

                                                                                        <div>

                                                                                            <h3>
                                                                                                {lead.name}
                                                                                            </h3>

                                                                                            <p>
                                                                                                {lead.company}
                                                                                            </p>

                                                                                        </div>

                                                                                    </div>

                                                                                    <div className="pipeline-info">

                                                                                        <div>
                                                                                            📧 {lead.email}
                                                                                        </div>

                                                                                        <div>
                                                                                            📞 {lead.phone}
                                                                                        </div>

                                                                                        <div>
                                                                                            🌐 {lead.source}
                                                                                        </div>

                                                                                    </div>

                                                                                    <div className="deal-value">

                                                                                        ₹ {lead.deal_value}

                                                                                    </div>

                                                                                    <div className="deal-value">

                                                                                        ₹
                                                                                        {lead.deal_value}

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

                                    )
                                )
                            }

                        </div>

                    </DragDropContext>

                </div>

            </div>

    );
}

export default PipelinePage;